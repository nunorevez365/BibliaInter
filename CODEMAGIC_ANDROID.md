# Compilar APK Android no Codemagic.io

Este projeto já inclui toda a configuração necessária para gerar o ficheiro `.apk` Android automaticamente no **Codemagic.io** através de Capacitor:

- `capacitor.config.json` — Identificador da app (`pt.manual.interlinear`), nome (`Manual Interlinear Bíblico`) e pasta de saída (`dist`).
- `codemagic.yaml` — Workflows prontos para compilar o APK sem precisar de Android Studio no computador.

## Passos no Codemagic.io

1. Envie este projeto para um repositório no **GitHub**, **GitLab** ou **Bitbucket**.
2. Aceda a **codemagic.io**, inicie sessão e clique em **Add application**.
3. Selecione o repositório e escolha a opção **Configure via `codemagic.yaml`**.
4. Clique em **Start new build** e escolha o workflow:
   - **`android-apk-debug`** (*recomendado para instalar já no telemóvel*): não precisa de nenhuma keystore nem variáveis extra. Ao terminar, descarregue o ficheiro `app-debug.apk` na secção **Artifacts**.
   - **`android-apk-release`** (*para publicar na Google Play*): carregue primeiro a sua keystore em **Teams / App settings → Code signing identities → Android keystores** com o nome de referência `keystore_reference` e execute o workflow para obter o `.apk` e o `.aab` assinados.
