import {
  findAllGroupMembers,
  findAllGroupLessons,
  findGroup,
  findGroupDeployment,
  findGroupLessons,
  findGroupMembers,
  findGroups,
  findGroupTasks,
} from "./groups.repository.js";

export async function listGroups() {
  const groups = await findGroups();
  const [memberRows, lessonRows] = await Promise.all([
    findAllGroupMembers(),
    findAllGroupLessons(),
  ]);

  const membersByGroup = new Map();
  for (const member of memberRows) {
    if (!membersByGroup.has(member.group_id)) membersByGroup.set(member.group_id, []);
    membersByGroup.get(member.group_id).push(member);
  }

  const lessonsByGroup = new Map();
  for (const lesson of lessonRows) {
    if (!lessonsByGroup.has(lesson.group_id)) lessonsByGroup.set(lesson.group_id, []);
    lessonsByGroup.get(lesson.group_id).push(lesson);
  }

  return groups.map((group) => ({
    ...group,
    members: membersByGroup.get(group.id) ?? [],
    lessons: lessonsByGroup.get(group.id) ?? [],
  }));
}

export async function getGroup(groupId) {
  const groups = await findGroup(groupId);
  if (groups.length === 0) return null;

  const [members, lessons, tasks, deploy] = await Promise.all([
    findGroupMembers(groupId),
    findGroupLessons(groupId),
    findGroupTasks(groupId),
    findGroupDeployment(groupId),
  ]);

  return {
    ...groups[0],
    members,
    lessons,
    tasks,
    deployment: deploy[0] ?? null,
  };
}
