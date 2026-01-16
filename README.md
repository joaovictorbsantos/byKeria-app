# byKeria App

Aplicativo de aluguel de bicicletas byKeria desenvolvido em React Native.

## 📱 Telas do Aplicativo

O aplicativo possui as seguintes telas totalmente interligadas:

1. **Home** - Tela inicial com boas-vindas e visualização de postos próximos
2. **Mapa Extendido** - Visualização do mapa com todos os postos disponíveis
3. **Popup Posto** - Detalhes do posto selecionado com bikes disponíveis
4. **Forma de Pagamento** - Gerenciamento de métodos de pagamento
5. **Adicionar Cartão** - Formulário para adicionar novo cartão
6. **Código de Retirada** - Exibição do código para retirar a bike
7. **Perfil** - Tela de perfil do usuário com opções de configuração
8. **Histórico** - Histórico de aluguéis realizados

## 🚀 Instalação e Execução

### Pré-requisitos

- Node.js instalado (versão 14 ou superior)
- npm ou yarn
- Expo CLI (instalado globalmente)

### Passos para rodar o projeto:

1. **Instale as dependências:**
```bash
npm install
```

2. **Inicie o projeto:**
```bash
npm start
# ou
npx expo start
```

3. **Execute no dispositivo:**
   - Para Android: Pressione `a` no terminal ou escaneie o QR code com o app Expo Go
   - Para iOS: Pressione `i` no terminal ou escaneie o QR code com a câmera
   - Para Web: Pressione `w` no terminal

## 📂 Estrutura do Projeto

```
byKeria-app/
├── screens/                      # Todas as telas do app
│   ├── HomeScreen.js
│   ├── MapaExtendidoScreen.js
│   ├── PopupPostoScreen.js
│   ├── FormaPagamentoScreen.js
│   ├── AdicionarCartaoScreen.js
│   ├── CodigoRetiradaScreen.js
│   ├── PerfilScreen.js
│   └── HistoricoScreen.js
├── navigation/                   # Configuração de navegação
│   └── AppNavigator.js
├── App.js                        # Componente principal
├── app.json                      # Configurações do Expo
├── package.json                  # Dependências do projeto
└── babel.config.js              # Configuração do Babel
```

## 🎨 Funcionalidades

- ✅ Navegação completa entre todas as telas
- ✅ Visualização de postos de bicicletas
- ✅ Seleção de bikes disponíveis
- ✅ Gerenciamento de formas de pagamento
- ✅ Visualização de código de retirada
- ✅ Perfil do usuário
- ✅ Histórico de aluguéis
- ✅ Layout original preservado (cores, fontes, imagens)

## 🔗 Navegação

O fluxo de navegação está totalmente configurado:

- Home → Mapa Extendido / Popup Posto / Perfil
- Mapa Extendido → Popup Posto / Perfil
- Popup Posto → Código de Retirada
- Perfil → Forma de Pagamento / Histórico
- Forma de Pagamento → Adicionar Cartão

## 📝 Observações

- Todas as imagens são carregadas através de URLs remotas
- O layout original foi preservado sem alterações
- As cores, fontes e estilos permanecem exatamente como no código original
- A navegação está funcional em todas as telas

## 🛠️ Tecnologias Utilizadas

- React Native
- Expo
- React Navigation
- React Native Gesture Handler
- React Native Safe Area Context

## 📱 Testando o App

Para testar o app em um dispositivo real:

1. Instale o app **Expo Go** no seu smartphone (disponível na Play Store/App Store)
2. Execute `npm start` no terminal
3. Escaneie o QR code exibido no terminal com o app Expo Go
4. O app será carregado no seu dispositivo

---

Desenvolvido com ❤️ para byKeria
