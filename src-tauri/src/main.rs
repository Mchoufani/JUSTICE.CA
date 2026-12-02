// Panneau colle au-dessus de la barre des taches, toute la largeur de l'ecran.
// - un clic sur l'icone de l'application : montre / cache le panneau (une seule copie
//   de l'application tourne ; les clics suivants sont instantanes) ;
// - le panneau se cache des qu'on clique ailleurs (donc un seul panneau a la fois) ;
// - aucun bouton dans la barre des taches pour la fenetre elle-meme.
#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

use std::sync::atomic::{AtomicBool, Ordering};
use std::sync::Mutex;
use std::time::{Duration, Instant};

use tauri::{AppHandle, Emitter, Manager, PhysicalPosition, PhysicalSize, WebviewWindow, WindowEvent};
use tauri_plugin_opener::OpenerExt;

/// Moment ou le panneau a ete cache. Un clic sur l'icone cache d'abord le panneau
/// (il perd le focus) puis relance l'application : ce 2e signal est ignore.
struct HiddenAt(Mutex<Option<Instant>>);

/// Vrai des que la page a donne sa hauteur : la fenetre apparait alors d'un coup, a sa place.
struct Pret(AtomicBool);

const IGNORE_AFTER_HIDE: Duration = Duration::from_millis(700);

/// Zone de l'ecran principal sans la barre des taches : (gauche, haut, droite, bas).
#[cfg(windows)]
fn work_area() -> Option<(i32, i32, i32, i32)> {
    use windows_sys::Win32::Foundation::RECT;
    use windows_sys::Win32::UI::WindowsAndMessaging::{SystemParametersInfoW, SPI_GETWORKAREA};
    let mut r = RECT { left: 0, top: 0, right: 0, bottom: 0 };
    let ok = unsafe { SystemParametersInfoW(SPI_GETWORKAREA, 0, &mut r as *mut RECT as *mut _, 0) };
    if ok != 0 {
        Some((r.left, r.top, r.right, r.bottom))
    } else {
        None
    }
}

#[cfg(not(windows))]
fn work_area() -> Option<(i32, i32, i32, i32)> {
    None
}

fn panel(app: &AppHandle) -> Option<WebviewWindow> {
    app.get_webview_window("main")
}

/// Toute la largeur, colle en bas de la zone de travail, a la hauteur du contenu.
fn place(window: &WebviewWindow, css_height: f64) {
    let scale = window.scale_factor().unwrap_or(1.0);
    let (left, top, right, bottom) = match work_area() {
        Some(a) => a,
        None => match window.current_monitor() {
            Ok(Some(m)) => {
                let p = m.position();
                let s = m.size();
                (p.x, p.y, p.x + s.width as i32, p.y + s.height as i32)
            }
            _ => return,
        },
    };
    let height = ((css_height * scale).round() as i32).clamp(100, bottom - top);
    let _ = window.set_size(PhysicalSize::new((right - left) as u32, height as u32));
    let _ = window.set_position(PhysicalPosition::new(left, bottom - height));
}

fn hide(app: &AppHandle) {
    if let Some(w) = panel(app) {
        if w.is_visible().unwrap_or(false) {
            *app.state::<HiddenAt>().0.lock().unwrap() = Some(Instant::now());
            let _ = w.hide();
        }
    }
}

fn show(app: &AppHandle) {
    if let Some(w) = panel(app) {
        let _ = app.emit("panneau-montre", ()); // la page remet la recherche a zero
        let _ = w.show();
        let _ = w.set_always_on_top(true);
        let _ = w.set_focus();
    }
}

/// Clic sur l'icone : montre ou cache.
fn toggle(app: &AppHandle) {
    let Some(w) = panel(app) else { return };
    if w.is_visible().unwrap_or(false) {
        hide(app);
        return;
    }
    let recent = app
        .state::<HiddenAt>()
        .0
        .lock()
        .unwrap()
        .map(|t| t.elapsed() < IGNORE_AFTER_HIDE)
        .unwrap_or(false);
    if !recent {
        show(app);
    }
}

/// La page donne la hauteur de son contenu : la fenetre prend cette hauteur.
#[tauri::command]
fn ajuster(app: AppHandle, window: WebviewWindow, hauteur: f64) {
    place(&window, hauteur);
    if !app.state::<Pret>().0.swap(true, Ordering::SeqCst) {
        show(&app); // premier affichage, une fois la page prete
    }
}

#[tauri::command]
fn cacher(app: AppHandle) {
    hide(&app);
}

/// Bouton Quitter : arrete vraiment l'application (le prochain clic sur l'icone la relance).
#[tauri::command]
fn quitter(app: AppHandle) {
    app.exit(0);
}

/// Ouvre un lien (site web, fichier ou application) puis cache le panneau.
/// "app:msedge" demarre un programme ; "file:C:\..." ouvre un fichier ; sinon une adresse web.
#[tauri::command]
fn ouvrir(app: AppHandle, cible: String) {
    ouvrir_sans_cacher(app.clone(), cible);
    hide(&app);
}

/// Ouvre un lien sans cacher le panneau (pour en ouvrir plusieurs d'un coup).
#[tauri::command]
fn ouvrir_sans_cacher(app: AppHandle, cible: String) {
    if let Some(prog) = cible.strip_prefix("app:") {
        #[cfg(windows)]
        {
            use std::os::windows::process::CommandExt;
            let _ = std::process::Command::new("cmd")
                .args(["/c", "start", "", prog, "--start-maximized"])
                .creation_flags(0x0800_0000) // pas de fenetre noire
                .spawn();
        }
        #[cfg(not(windows))]
        let _ = prog;
    } else if let Some(path) = cible.strip_prefix("file:") {
        let _ = app.opener().open_path(path, None::<&str>);
    } else {
        let _ = app.opener().open_url(&cible, None::<&str>);
    }
}

fn main() {
    tauri::Builder::default()
        // une seule copie : un nouveau clic sur l'icone arrive ici
        .plugin(tauri_plugin_single_instance::init(|app, _args, _cwd| toggle(app)))
        .plugin(tauri_plugin_opener::init())
        .manage(HiddenAt(Mutex::new(None)))
        .manage(Pret(AtomicBool::new(false)))
        .invoke_handler(tauri::generate_handler![ajuster, cacher, quitter, ouvrir, ouvrir_sans_cacher])
        .on_window_event(|window, event| {
            if let WindowEvent::Focused(false) = event {
                hide(window.app_handle());
            }
        })
        .setup(|app| {
            if let Some(w) = panel(app.handle()) {
                place(&w, 600.0); // hauteur provisoire ; la page envoie la vraie hauteur
            }
            Ok(())
        })
        .run(tauri::generate_context!())
        .expect("erreur au demarrage de l'application");
}
