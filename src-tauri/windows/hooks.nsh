; Apres l'installation : Windows oublie les anciennes images d'icones
; (sinon la barre des taches peut garder l'ancienne icone de couleur).
!macro NSIS_HOOK_POSTINSTALL
  ExecWait '"$SYSDIR\ie4uinit.exe" -show'
!macroend
