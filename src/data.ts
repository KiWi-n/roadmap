import { RoadmapData } from "./types";

export const roadmapData: RoadmapData = {
  nodes: [
    {
      id: "1",
      title: "Согласовать предварительные даты",
      description: "Компания направляет заявку с намерением провести программу ДПО в следующем семестре, администратор программы согласовывает",
      duration: "1 дн.",
      responsible: "админ, лид",
      side: "ВК",
      icon: "CalendarClock",
      input: "даты начала семестра",
      output: "предв. дата"
    },
    {
      id: "2",
      title: "Подтвердить даты проведения потока программы",
      description: "Компания связывается с администратором и подтверждает свое намерение и даты в начале семестра",
      duration: "1 дн.",
      responsible: "админ, лид",
      side: "ВК",
      icon: "CalendarCheck",
      input: "предв. дата, данные о занятости",
      output: "согл. дата"
    },
    {
      id: "3",
      title: "Подготовить рекламную кампанию",
      description: "Компания подготавливает материалы для проведения кампании, форма со ссылкой для регистрации",
      duration: "7 дн.",
      responsible: "куратор",
      side: "К",
      icon: "Megaphone",
      input: "данные о программе, рекламные наработки",
      output: "постеры, тексты, заявка"
    },
    {
      id: "4",
      title: "Подготовить рекламную кампанию",
      description: "Получить от компании рекламные наработки, подготовить тексты для публикации в доступных каналах, создать форму для регистрации",
      duration: "7 дн.",
      responsible: "админ",
      side: "В",
      icon: "FilePenLine",
      input: "данные о прогр., наработки",
      output: "постеры, тексты"
    },
    {
      id: "5",
      title: "Разработать программу ДПО",
      description: "Компания предоставляет видение программы и список тем, руководитель разрабатывает программу, спикеры готовят материалы для студентов",
      duration: "14 дн.",
      responsible: "куратор, препод, рук.",
      side: "ВК",
      icon: "BookOpenCheck",
      input: "видение содержания",
      output: "программа, презентации"
    },
    {
      id: "6",
      title: "Согласовать организационные детали программы",
      description: "Согласование расписания, места проведения и спикеров",
      duration: "10 дн.",
      responsible: "админ, куратор",
      side: "ВК",
      icon: "Settings2",
      input: "даты проведения",
      output: "расписание, место, спикеры"
    },
    {
      id: "7",
      title: "Провести рекламную кампанию и набор слушателей",
      description: "Компания проводит рекламную кампанию (публикует рекламные посты в своих каналах), обрабатывает заявки, добавляет участников в чат программы",
      duration: "14 дн.",
      responsible: "куратор",
      side: "К",
      icon: "RadioTower",
      input: "постеры, каналы, заявка",
      output: "набранные слушатели в чате"
    },
    {
      id: "8",
      title: "Провести рекламную кампанию и набор слушателей",
      description: "Вуз проводит рекламную кампанию (публикует рекламные посты в своих каналах), обрабатывает заявки, добавляет участников в чат программы",
      duration: "14 дн.",
      responsible: "админ",
      side: "В",
      icon: "School",
      input: "постеры, каналы",
      output: "набранные слушатели"
    },
    {
      id: "9",
      title: "Согласовать содерж. прогр.",
      description: "Согласование программы ДПО со службой проректора по ДПО",
      duration: "10 дн.",
      responsible: "рук., директор",
      side: "В",
      icon: "ClipboardCheck",
      input: "программа ДПО",
      output: "согл. программа"
    },
    {
      id: "10",
      title: "Доработка программы",
      description: "Резервный этап на внесение изменений в программу",
      duration: "4 дн.",
      responsible: "рук., директор",
      side: "В",
      icon: "PencilRuler",
      input: "прогр. с недочетами",
      output: "готовая программа"
    },
    {
      id: "11",
      title: "Провести отбор и сформировать список слушателей",
      description: "Компания проводит отбор участников программы",
      duration: "2 дн.",
      responsible: "куратор, админ",
      side: "К",
      icon: "UserCheck",
      input: "набранные слушатели",
      output: "список прошедших отбор"
    },
    {
      id: "12",
      title: "Сбор документов",
      description: "",
      duration: "4 дн.",
      responsible: "админ",
      side: "В",
      icon: "FolderOpen",
      input: "список прошедших",
      output: "личные дела"
    },
    {
      id: "13",
      title: "Подписать договоры/оплата",
      description: "",
      duration: "5 дн.",
      responsible: "админ",
      side: "В",
      icon: "FileSignature",
      input: "приказы, договоры",
      output: "подписанные дог., оплата"
    },
    {
      id: "14",
      title: "Провести обучение",
      description: "",
      duration: "47 дн.",
      responsible: "преподы, админ",
      side: "ВК",
      icon: "GraduationCap",
      input: "расписание, материалы",
      output: "проведены занятия"
    },
    {
      id: "15",
      title: "Итоговая аттестация",
      description: "",
      duration: "1 дн.",
      responsible: "куратор",
      side: "К",
      icon: "BadgeCheck",
      input: "материалы для аттестации",
      output: "список прошедших"
    },
    {
      id: "16",
      title: "Изготовить удостоверения",
      description: "",
      duration: "12 дн.",
      responsible: "админ",
      side: "В",
      icon: "IdCard",
      input: "список прошедших",
      output: "изготовленные удостов."
    },
    {
      id: "17",
      title: "Собрать обратную связь",
      description: "",
      duration: "14 дн.",
      responsible: "админ",
      side: "В",
      icon: "MessageSquareQuote",
      input: "форма связи",
      output: "ответы слушателей"
    },
    {
      id: "18",
      title: "Выдать удостоверения",
      description: "",
      duration: "14 дн.",
      responsible: "админ",
      side: "В",
      icon: "Handshake",
      input: "изготовленные удостов.",
      output: "все выданы"
    }
  ],
  edges: [
    ["1", "2"],
    ["2", "3"],
    ["2", "4"],
    ["2", "5"],
    ["2", "6"],
    ["3", "7"],
    ["4", "8"],
    ["5", "9"],
    ["9", "10"],
    ["7", "11"],
    ["8", "11"],
    ["10", "11"],
    ["6", "11"],
    ["11", "12"],
    ["12", "13"],
    ["13", "14"],
    ["14", "15"],
    ["15", "16"],
    ["16", "18"],
    ["14", "17"]
  ],
  levels: [
    ["1"],
    ["2"],
    ["3", "4", "5", "6"],
    ["7", "8", "9"],
    ["10"],
    ["11"],
    ["12"],
    ["13"],
    ["14"],
    ["15", "17"],
    ["16"],
    ["18"]
  ]
};

// Simple DAG validation on load (useful for development)
export function validateRoadmap() {
  const nodeIds = new Set(roadmapData.nodes.map(n => n.id));
  const edgesValid = roadmapData.edges.every(([from, to]) => nodeIds.has(from) && nodeIds.has(to));
  if (!edgesValid) console.error("Invalid edges found");

  const orderedNodesInLevels = new Set(roadmapData.levels.flat());
  if (orderedNodesInLevels.size !== nodeIds.size) {
    console.error("Mismatch between levels and nodes");
  }
}
