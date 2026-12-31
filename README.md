# GenoMatica

Aplicativo de matemática e física em português, com trilhas de estudo, mentores históricos, exercícios explicados e laboratórios interativos. Funciona offline e armazena o progresso no próprio dispositivo.

## Versão 4.0

- Perfil local: escolha nome ou apelido no primeiro acesso; altere em Ajustes.

- 51 temas: 30 de matemática e 21 de física.
- 11 mentores, com filtro por matéria.
- Regras, fórmulas, exemplos e explicações detalhadas.
- Simuladores de Newton, Pitágoras e integral.
- Tema escuro, claro ou automático.

## Desenvolvimento

Pré-requisitos: Node.js, npm, Android Studio, Android SDK (API 37) e JDK 21.

Na raiz:

```powershell
npm.cmd ci
npm.cmd run android:sync
npm.cmd run android:open
```

No Android Studio, escolha o JDK 21 para o Gradle. Gere o APK de teste pelo menu Build ou, no terminal com JDK 21:

```powershell
cd android
.\gradlew.bat :app:assembleDebug
```

O APK fica em `android/app/build/outputs/apk/debug/app-debug.apk`. O identificador existente é `br.com.mathema.app`; para atualizar no tablet sem desinstalar, use a mesma assinatura da instalação anterior. Chaves de assinatura, APKs, dependências e configurações locais não fazem parte do repositório.

## Testes

Na raiz:

```powershell
node test-logic.cjs
node test-review.cjs
node tests/newton.cjs
node tests/pitagoras.cjs
node tests/integral.cjs
```

O código web está em `www/`, e os arquivos do projeto Android estão em `android/`. Execute o sync do Capacitor depois de modificar os arquivos web.
