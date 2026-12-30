import type { LangCode } from '../languages';

const en = {
  title: 'Add Sneat App to ChatGPT',
  description:
    'Ask what’s on the family calendar, check a shopping list or look up a car’s insurance date. You choose which Spaces ChatGPT can use.',
  preview:
    'For ChatGPT Business, Enterprise and Edu on the web. This setup is in preview. We haven’t verified ChatGPT sign-in end to end yet.',
  allow: 'Review your choices and select Allow access.',
  details: 'Connection details',
  server: 'MCP server URL',
  copy: 'Copy URL',
  copied: 'Copied',
  manual: 'Select the URL above and copy it manually.',
  auth: 'Authentication',
  name: 'Plugin name',
  plugins: 'Open ChatGPT Plugins',
  access: 'Who can add a plugin?',
  plans:
    'On Business, you must be an owner or admin. On Enterprise or Edu, an admin can also grant you permission. If the option is missing, ask your admin. Check your organization’s policy before sharing family or personal data.',
  help: 'Check OpenAI’s requirements',
  add: 'Create a plugin',
  start:
    'In ChatGPT Plugins, select + and choose Add custom MCP server. Name it Sneat App. Under Connection, paste the server URL, including /mcp, and choose OAuth.',
  confirm:
    'Read the risk warning. If you agree, tick the box and select Create as a plugin. Review the tools and install the plugin.',
  connect: 'Choose what to share',
  account:
    'When Sneat App opens auth.sneat.co, choose the Google account you use for Sneat App. Choose Read only for your Family Space, or for Personal if you want your own calendar. ChatGPT can read lists, events and assets in each connected Space, including their notes. Use No access for other Spaces.',
  write:
    'Choose Read & write only if you want ChatGPT to make changes. Other members can see them.',
  try: 'Ask about your week',
  chat: 'Start a new chat, type @ and select Sneat App. If you connected Family, try this question.',
  prompt: 'What’s on our family calendar this week?',
  personal:
    'With one Family Space connected, it’s the default. If you connected several, name the Space in your question. For a Personal Space, ask “What’s on my Personal calendar tomorrow?”',
  stop: 'Disconnect at any time',
  manage: 'Connected assistants',
  disconnect:
    'Choose Disconnect to stop future access. Information already shared in chats stays there.',
};

const ru = {
  title: 'Как подключить Sneat App к ChatGPT',
  description:
    'Узнайте, что у семьи в планах, проверьте список покупок или уточните, когда заканчивается страховка машины. Вы сами выбираете, какие пространства будут доступны ChatGPT.',
  preview:
    'Для веб-версии ChatGPT Business, Enterprise и Edu. Подключение пока в тестовом режиме. Мы ещё не проверили весь процесс входа через ChatGPT.',
  allow: 'Проверьте выбранные права и нажмите Allow access.',
  details: 'Данные для подключения',
  server: 'Адрес MCP-сервера',
  copy: 'Скопировать',
  copied: 'Скопировано',
  manual: 'Выделите адрес выше и скопируйте его вручную.',
  auth: 'Авторизация',
  name: 'Название плагина',
  plugins: 'Открыть плагины ChatGPT',
  access: 'Перед началом',
  plans:
    'На тарифе Business добавить плагин могут владельцы и администраторы. На Enterprise и Edu администратор может дать такое право участникам. Если нужного пункта нет, обратитесь к администратору. Прежде чем делиться семейными или личными данными, проверьте правила вашей организации.',
  help: 'Требования OpenAI',
  add: 'Создайте плагин',
  start:
    'В разделе Plugins нажмите «+» и выберите Add custom MCP server. Назовите плагин Sneat App. В разделе Connection вставьте адрес сервера целиком, включая /mcp, и выберите OAuth.',
  confirm:
    'Прочитайте предупреждение. Если вы согласны, поставьте галочку и нажмите Create as a plugin. Проверьте список инструментов и установите плагин.',
  connect: 'Выберите доступ',
  account:
    'На странице auth.sneat.co выберите аккаунт Google, с которым вы входите в Sneat App. Для семейного пространства (Family) выберите Read only. Для своего календаря выберите Read only у личного пространства (Personal). ChatGPT сможет читать списки, события и данные об имуществе в подключённых пространствах, включая заметки к ним. Для остальных выберите No access.',
  write:
    'Выберите Read & write, только если хотите разрешить ChatGPT вносить изменения. Их увидят другие участники пространства.',
  try: 'Спросите о планах',
  chat: 'В новом чате введите @ и выберите Sneat App. Если вы подключили семейное пространство, задайте такой вопрос.',
  prompt: 'Что у нас в семейном календаре на этой неделе?',
  personal:
    'Если подключено одно семейное пространство, оно используется по умолчанию. Если их несколько, укажите название пространства в вопросе. Для личного пространства спросите «Что у меня завтра в личном календаре?»',
  stop: 'Как отключить доступ',
  manage: 'Подключённые помощники',
  disconnect:
    'Нажмите Disconnect, чтобы закрыть доступ. Данные, которыми вы уже поделились в чатах, останутся там.',
};

export const chatGPT: Record<LangCode, typeof en> = { en, ru };
