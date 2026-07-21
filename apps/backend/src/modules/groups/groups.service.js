import {
  findAllGroupMembers,
  findGroup,
  findGroupDeployment,
  findGroupLessons,
  findGroupMembers,
  findGroups,
  findGroupTasks,
} from "./groups.repository.js";

export async function listGroups() {
  const groups = await findGroups();
  const memberRows = await findAllGroupMembers();

  const membersByGroup = new Map();
  for (const member of memberRows) {
    if (!membersByGroup.has(member.group_id)) membersByGroup.set(member.group_id, []);
    membersByGroup.get(member.group_id).push(member);
  }

  return groups.map((group) => ({
    ...group,
    members: membersByGroup.get(group.id) ?? [],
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
