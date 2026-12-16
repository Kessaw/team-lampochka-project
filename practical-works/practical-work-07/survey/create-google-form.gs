/**
 * Создаёт Google-форму для самостоятельной работы 7.
 *
 * Как запустить:
 *   1. Откройте script.google.com и создайте пустой проект.
 *   2. Вставьте этот код в файл Code.gs.
 *   3. Нажмите Run у функции createWalkForm и разрешите доступ.
 *   4. Ссылки на форму появятся в журнале выполнения (View → Logs).
 *
 * Форма создаётся без изображений: участники смотрят прототип отдельно.
 */

function createWalkForm() {
  const form = FormApp.create('Проверка прототипа сайта «шагом»');

  form.setDescription(
    'Мы — команда «Лампочка». Делаем сервис пеших маршрутов «шагом»: ' +
      'он помогает выбрать прогулку под настроение, свободное время и уровень подготовки.\n\n' +
      'Представьте, что прототип — это уже готовый сайт. ' +
      'Ответьте на вопросы: что понятно, что удобно и что можно улучшить. ' +
      'Опрос анонимный, займёт 3–4 минуты. Спасибо!'
  );

  form.setCollectEmail(false);
  form.setLimitOneResponsePerUser(false);
  form.setAllowResponseEdits(false);
  form.setShowLinkToRespondAgain(false);
  form.setProgressBar(true);
  form.setConfirmationMessage('Спасибо! Ваши ответы помогут улучшить сервис «шагом».');

  // Первая страница: приветствие и два вопроса о респонденте
  form.addSectionHeaderItem().setTitle('Коротко о вас');
  form.addMultipleChoiceItem()
    .setTitle('Ваш возраст')
    .setChoiceValues(['16–20', '21–25', '26–35', '36–45', '46 и старше'])
    .setRequired(true);
  form.addMultipleChoiceItem()
    .setTitle('Как часто вы гуляете пешком?')
    .setChoiceValues([
      'Почти каждый день',
      '1–2 раза в неделю',
      'Несколько раз в месяц',
      'Реже, чем раз в месяц',
      'Затрудняюсь ответить'
    ])
    .setRequired(true);

  // Вторая страница
  form.addPageBreakItem().setTitle('Как вам сайт');
  form.addScaleItem()
    .setTitle('Насколько понятно, для чего нужен сервис «шагом»?')
    .setBounds(1, 5)
    .setLabels('Совсем непонятно', 'Полностью понятно')
    .setRequired(true);
  form.addScaleItem()
    .setTitle('Насколько вам нравится оформление сайта?')
    .setBounds(1, 5)
    .setLabels('Совсем не нравится', 'Очень нравится')
    .setRequired(true);
  form.addMultipleChoiceItem()
    .setTitle('Удобно ли устроена главная страница?')
    .setChoiceValues([
      'Да, всё понятно с первого взгляда',
      'В целом понятно',
      'Пришлось присматриваться',
      'Нет, непонятно'
    ])
    .setRequired(true);
  form.addScaleItem()
    .setTitle('Насколько легко найти маршрут по времени, сложности или месту?')
    .setBounds(1, 5)
    .setLabels('Очень сложно', 'Очень легко')
    .setRequired(true);
  form.addMultipleChoiceItem()
    .setTitle('Достаточно ли информации в карточке маршрута, чтобы решить, подходит ли он вам?')
    .setChoiceValues([
      'Да, информации достаточно',
      'Скорее достаточно, но кое-чего не хватает',
      'Нет, информации мало'
    ])
    .setRequired(true);
  form.addMultipleChoiceItem()
    .setTitle('Понятно ли, как сохранить маршрут и где потом его найти?')
    .setChoiceValues([
      'Да, понятно',
      'В целом понятно',
      'Пришлось разбираться',
      'Нет, непонятно'
    ])
    .setRequired(true);
  form.addCheckboxItem()
    .setTitle('Какие экраны понравились больше всего?')
    .setHelpText('Можно выбрать несколько вариантов.')
    .setChoiceValues([
      'Главная',
      'Маршруты (каталог)',
      'Сохранённые',
      'Карточка маршрута',
      'Меню',
      'Затрудняюсь ответить'
    ])
    .setRequired(true);

  // Третья страница
  form.addPageBreakItem().setTitle('Итоги');
  form.addMultipleChoiceItem()
    .setTitle('Возникли ли трудности при знакомстве с сайтом?')
    .setChoiceValues([
      'Нет, всё получилось с первого раза',
      'Были небольшие трудности',
      'Было сложно разобраться',
      'Затрудняюсь ответить'
    ])
    .setRequired(true);
  form.addCheckboxItem()
    .setTitle('Что бы вы хотели улучшить или добавить?')
    .setHelpText('Можно выбрать несколько вариантов.')
    .setChoiceValues([
      'Подсказки к фильтрам',
      'Чуть крупнее шрифт и контраст',
      'Больше маршрутов в каталоге',
      'Отзывы и фотографии',
      'Карта и ведение по маршруту',
      'Свой вариант (напишу ниже)'
    ])
    .setRequired(false);
  form.addScaleItem()
    .setTitle('Насколько вероятно, что вы воспользуетесь сервисом «шагом»?')
    .setBounds(1, 5)
    .setLabels('Вряд ли', 'Точно воспользуюсь')
    .setRequired(true);
  form.addParagraphTextItem()
    .setTitle('Ваши пожелания и замечания')
    .setHelpText('Что понравилось больше всего? Что можно сделать удобнее?')
    .setRequired(false);

  Logger.log('Ссылка для респондентов: ' + form.getPublishedUrl());
  Logger.log('Ссылка для редактирования: ' + form.getEditUrl());
  return form;
}
