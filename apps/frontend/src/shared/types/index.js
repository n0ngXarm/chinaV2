/**
 * @typedef {Object} Lesson
 * @property {number} id
 * @property {string} book_id
 * @property {number} lesson_number
 * @property {string} title_zh
 * @property {string} title_th
 * @property {number} page_start
 * @property {number} [vocab_count]
 * @property {number} [grammar_count]
 * @property {number} [dialogue_count]
 * @property {number} [quiz_count]
 */

/**
 * @typedef {Object} GroupMember
 * @property {number} id
 * @property {string} group_id
 * @property {string} name
 * @property {string} role
 * @property {string} [responsibility]
 */

/**
 * @typedef {Object} ProjectGroup
 * @property {string} id
 * @property {string} name
 * @property {string} theme
 * @property {number} member_count
 * @property {number} lesson_count
 * @property {string} status
 * @property {GroupMember[]} [members]
 */

/**
 * @typedef {Object} VocabItem
 * @property {number} id
 * @property {string} hanzi
 * @property {string} pinyin
 * @property {string} thai
 * @property {string} [example]
 */

/**
 * @typedef {Object} QuizOption
 * @property {number} id
 * @property {string} label
 */

/**
 * @typedef {Object} QuizQuestion
 * @property {number} id
 * @property {string} question
 * @property {QuizOption[]} options
 */

export {};
