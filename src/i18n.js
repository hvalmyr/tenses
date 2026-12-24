/** Trilingual UI and canonical 23 tense/form labels; does not replace the original atlas dataset. */
export const UI = {
  es: { title:"Atlas de verbos españoles", search:"Buscar verbos", filters:"Filtros", allVerbs:"Todos los verbos", morphological:"Irregularidades morfológicas", anyChange:"Cualquier cambio registrado", base:"Verbos base", derived:"Verbos derivados", unresolved:"Derivación sin resolver", definitions:"Definiciones", translation:"Traducción", examples:"Ejemplos", source:"Fuente", unavailable:"No hay definición documentada", indicative:"Indicativo", subjunctive:"Subjuntivo", imperative:"Imperativo", nonfinite:"Formas no personales", count:"Cantidad", percentage:"Porcentaje", export:"Exportar CSV", verified:"Verificado", pending:"Pendiente", variety:"Variedad regional", category:"Categoría de irregularidad", conjugation:"Conjugación", lemma:"Verbo", language:"Idioma" },
  en: { title:"Spanish Verb Atlas", search:"Search verbs", filters:"Filters", allVerbs:"All verbs", morphological:"Morphological irregularities", anyChange:"Any tracked change", base:"Base verbs", derived:"Derived verbs", unresolved:"Unresolved ancestry", definitions:"Definitions", translation:"Translation", examples:"Examples", source:"Source", unavailable:"No sourced definition available", indicative:"Indicative", subjunctive:"Subjunctive", imperative:"Imperative", nonfinite:"Non-finite forms", count:"Count", percentage:"Percentage", export:"Export CSV", verified:"Verified", pending:"Pending review", variety:"Regional profile", category:"Irregularity category", conjugation:"Conjugation", lemma:"Verb", language:"Language" },
  ru: { title:"Атлас испанских глаголов", search:"Поиск глаголов", filters:"Фильтры", allVerbs:"Все глаголы", morphological:"Морфологические неправильности", anyChange:"Любые учтённые изменения", base:"Непроизводные глаголы", derived:"Производные глаголы", unresolved:"Происхождение не установлено", definitions:"Значения", translation:"Перевод", examples:"Примеры", source:"Источник", unavailable:"Подтверждённое значение отсутствует", indicative:"Изъявительное наклонение", subjunctive:"Сослагательное наклонение", imperative:"Повелительное наклонение", nonfinite:"Неличные формы", count:"Количество", percentage:"Процент", export:"Экспорт CSV", verified:"Проверено", pending:"Ожидает проверки", variety:"Региональный вариант", category:"Тип неправильности", conjugation:"Спряжение", lemma:"Глагол", language:"Язык" }
};
export const TENSE_LABELS = [
["indicative.present","Presente","Present","Настоящее время"],
["indicative.imperfect","Pretérito imperfecto","Imperfect","Имперфект"],
["indicative.preterite","Pretérito perfecto simple","Preterite","Простое прошедшее (претерит)"],
["indicative.future","Futuro simple","Simple future","Простое будущее"],
["indicative.conditional","Condicional simple","Simple conditional","Простой кондиционал"],
["indicative.presentPerfect","Pretérito perfecto compuesto","Present perfect","Сложное прошедшее (перфект)"],
["indicative.pluperfect","Pretérito pluscuamperfecto","Past perfect","Предпрошедшее время"],
["indicative.preteriteAnterior","Pretérito anterior","Preterite anterior","Предшествующее прошедшее"],
["indicative.futurePerfect","Futuro compuesto","Future perfect","Сложное будущее"],
["indicative.conditionalPerfect","Condicional compuesto","Conditional perfect","Сложный кондиционал"],
["subjunctive.present","Presente de subjuntivo","Present subjunctive","Настоящее сослагательное"],
["subjunctive.imperfect","Pretérito imperfecto de subjuntivo","Imperfect subjunctive","Прошедшее сослагательное"],
["subjunctive.future","Futuro de subjuntivo","Future subjunctive","Будущее сослагательное"],
["subjunctive.presentPerfect","Pretérito perfecto de subjuntivo","Present perfect subjunctive","Перфект сослагательного"],
["subjunctive.pluperfect","Pretérito pluscuamperfecto de subjuntivo","Past perfect subjunctive","Предпрошедшее сослагательное"],
["subjunctive.futurePerfect","Futuro perfecto de subjuntivo","Future perfect subjunctive","Сложное будущее сослагательное"],
["imperative.affirmative","Imperativo afirmativo","Affirmative imperative","Утвердительное повелительное"],
["imperative.negative","Imperativo negativo","Negative imperative","Отрицательное повелительное"],
["nonfinite.infinitive","Infinitivo simple","Infinitive","Инфинитив"],
["nonfinite.perfectInfinitive","Infinitivo compuesto","Perfect infinitive","Сложный инфинитив"],
["nonfinite.gerund","Gerundio simple","Gerund","Герундий"],
["nonfinite.perfectGerund","Gerundio compuesto","Perfect gerund","Сложный герундий"],
["nonfinite.participle","Participio","Participle","Причастие прошедшего времени"]
].map(([id,es,en,ru])=>({id,es,en,ru}));
export const t=(key,lang="ru")=>UI[lang]?.[key]??UI.en[key]??key;
export const tenseLabel=(id,lang="ru")=>{const x=TENSE_LABELS.find(x=>x.id===id);return x?.[lang]??x?.es??id;};
export const getSenses=(dictionary,lemma,lang="ru")=>{const item=dictionary?.entries?.[lemma]??dictionary?.[lemma];const senses=item?.[lang]?.senses??[];return {senses,missing:!senses.length,source:item?.[lang]?.source??null};};
