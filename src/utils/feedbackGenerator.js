import templates from '../data/templates.json';

export function generateFeedback(formData) {
  const { studentName, subject, date, classContent, attention, participation, mastery, note, teacherName, grade } = formData;
  const template = templates[subject];

  if (!template) {
    return '所选科目暂无模板，请联系管理员添加。';
  }

  const { contentSummary, knowledgePoints } = parseClassContent(classContent, subject);
  const { performanceSummary, exerciseFeedback, strengths, weaknesses, parentSuggestion } = evaluateRatings({ attention, participation, mastery, note, subject });

  let result = template.greeting.replace('{studentName}', studentName) + '\n\n';

  for (const section of template.sections) {
    result += section.title + '\n';
    result += section.body
      .replace('{studentName}', studentName)
      .replace('{contentSummary}', contentSummary)
      .replace('{knowledgePoints}', knowledgePoints)
      .replace('{performanceSummary}', performanceSummary)
      .replace('{exerciseFeedback}', exerciseFeedback)
      .replace('{strengths}', strengths)
      .replace('{weaknesses}', weaknesses)
      .replace('{parentSuggestion}', parentSuggestion) + '\n\n';
  }

  result += template.closing
    .replace('{teacherName}', teacherName || 'XX')
    .replace('{date}', date);

  // Auto-adjust for junior high (中考) vs senior high (高考)
  if (grade && grade.startsWith('初')) {
    result = result.replace(/高考/g, '中考').replace(/高中/g, '初中');
  }

  return result;
}

function parseClassContent(content, subject) {
  const sentences = content.replace(/[，,。.；;！!？?\n]/g, '|').split('|').filter(s => s.trim());
  const contentSummary = sentences.slice(0, 3).join('、') || content.slice(0, 100);

  const keywords = {
    '数学': '函数与导数、解析几何、概率统计',
    '物理': '力学分析、电磁场、实验探究',
    '化学': '化学反应原理、有机化学、物质结构',
    '英语': '阅读理解、完形填空、写作技巧'
  };
  const knowledgePoints = keywords[subject] || '核心考点';

  return { contentSummary, knowledgePoints };
}

function evaluateRatings({ attention, participation, mastery, note }) {
  const avg = (attention + participation + mastery) / 3;

  // Build performance summary from scores
  const attentionText = {
    5: '听课极为专注，全程紧跟老师节奏',
    4: '听课比较认真，注意力集中',
    3: '听课状态一般，偶有走神',
    2: '听课时有分心，需要提醒',
    1: '听课状态不佳，需要重点关注'
  };
  const participationText = {
    5: '课堂互动非常积极，主动思考和回答问题',
    4: '能够积极参与课堂互动，回答问题较为主动',
    3: '课堂参与度一般，需要老师引导才能互动',
    2: '课堂互动较少，不太主动发言',
    1: '课堂参与度低，缺乏互动意愿'
  };
  const masteryText = {
    5: '对所学知识点理解透彻，能够举一反三',
    4: '对课堂内容掌握较好，基本能够独立解题',
    3: '对知识点有基本理解，部分内容还需巩固',
    2: '对课堂内容理解存在困难，需要更多练习',
    1: '对所学知识掌握不足，需要从基础重新梳理'
  };

  const performanceSummary = `${attentionText[attention] || attentionText[3]}。${participationText[participation] || participationText[3]}`;

  let exerciseFeedback;
  if (mastery >= 5) exerciseFeedback = '练习题完成质量很高，对课堂知识掌握扎实，能够灵活运用所学方法解题';
  else if (mastery >= 4) exerciseFeedback = '练习题完成质量较好，对主要知识点有较好的掌握';
  else if (mastery >= 3) exerciseFeedback = '练习题基本能够完成，部分知识点还需进一步加强和巩固';
  else exerciseFeedback = '练习题完成情况不太理想，需要增加针对性的基础训练';

  let strengths, weaknesses;
  const bestScore = Math.max(attention, participation, mastery);
  const worstScore = Math.min(attention, participation, mastery);

  if (note) {
    if (note.includes('进步') || note.includes('提高') || note.includes('努力')) {
      strengths = `${note}，学习态度值得肯定`;
    } else if (note.includes('粗心') || note.includes('马虎') || note.includes('弱')) {
      weaknesses = `${note}，需要针对性加强训练`;
    }
  }

  if (!strengths) {
    if (bestScore >= 4 && bestScore === attention) strengths = '课堂听讲认真专注，学习态度端正';
    else if (bestScore >= 4 && bestScore === participation) strengths = '课堂参与积极，敢于表达自己的想法';
    else if (bestScore >= 4 && bestScore === mastery) strengths = '知识理解和运用能力较强，学习效率高';
    else if (avg >= 3.5) strengths = '整体学习状态良好，各项表现较为均衡';
    else strengths = '学习态度尚可，有提升空间';
  }

  if (!weaknesses) {
    if (worstScore <= 3 && worstScore === attention) weaknesses = '听课专注度有待提高，课堂上容易被分散注意力';
    else if (worstScore <= 3 && worstScore === participation) weaknesses = '课堂互动参与不够积极，建议多主动思考和提问';
    else if (worstScore <= 3 && worstScore === mastery) weaknesses = '知识掌握还需加强，建议课后多做回顾和总结';
    else if (avg <= 3.5) weaknesses = '部分环节还有提升空间，需要持续努力';
    else weaknesses = '整体表现良好，建议在解题速度和技巧上继续精进';
  }

  let parentSuggestion;
  if (avg >= 4.5) parentSuggestion = '孩子目前状态很好，请继续给予鼓励和支持，保持良好的学习节奏';
  else if (avg >= 3.5) parentSuggestion = '多鼓励孩子保持学习积极性，适当关注学习进度，有问题及时沟通';
  else if (avg >= 2.5) parentSuggestion = '建议多关注孩子的学习状态，督促课后复习和作业完成，我们也会加强辅导力度';
  else parentSuggestion = '孩子目前学习存在一定困难，建议家长多与老师沟通，共同帮助孩子找到问题根源并制定改进计划';

  return { performanceSummary, exerciseFeedback, strengths, weaknesses, parentSuggestion };
}
