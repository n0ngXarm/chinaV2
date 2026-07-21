#!/usr/bin/env bash
set -euo pipefail

PROJECT_DIR="/home/pisitpong/China-v2"
OLD_PROJECT_DIR="/home/pisitpong/ProjectChina"
PROJECT_GROUP="china-v2"
USERS=(habibi neung suparkon oumpt add000 palm leapii kingshaow kingshadow)

if [[ "${EUID}" -ne 0 ]]; then
  echo "Run with sudo: sudo bash $0" >&2
  exit 1
fi

/usr/sbin/groupadd -f "${PROJECT_GROUP}"

for user in "${USERS[@]}"; do
  if id "${user}" >/dev/null 2>&1; then
    /usr/sbin/usermod -aG "${PROJECT_GROUP}" "${user}"
  fi
done

chgrp -R "${PROJECT_GROUP}" "${PROJECT_DIR}"
chmod -R g+rwX,o+rwX "${PROJECT_DIR}"
find "${PROJECT_DIR}" -type d -exec chmod g+s {} +
chmod o+x /home/pisitpong

cat > /etc/profile.d/china-v2-auto-cd.sh <<'EOF'
# Auto-enter China-v2 for classroom users. Disable per shell with CHINA_V2_NO_AUTO_CD=1.
case "$-" in
  *i*) ;;
  *) return 0 2>/dev/null || exit 0 ;;
esac

_current_user="${USER:-$(id -un 2>/dev/null)}"
if [ "$_current_user" = "pisitpong" ]; then
  return 0 2>/dev/null || true
fi

if [ -n "${CHINA_V2_NO_AUTO_CD:-}" ]; then
  return 0 2>/dev/null || true
fi

_project_dir="/home/pisitpong/China-v2"
if [ -d "$_project_dir" ]; then
  umask 0002
  cd "$_project_dir" 2>/dev/null || true
fi
unset _current_user _project_dir
EOF

chmod 0644 /etc/profile.d/china-v2-auto-cd.sh

if ! grep -q "china-v2-auto-cd.sh" /etc/bash.bashrc; then
  cat >> /etc/bash.bashrc <<'EOF'

# Auto-enter China-v2 for classroom users.
if [ -f /etc/profile.d/china-v2-auto-cd.sh ]; then
  . /etc/profile.d/china-v2-auto-cd.sh
fi
EOF
fi

for user in "${USERS[@]}"; do
  if ! id "${user}" >/dev/null 2>&1; then
    continue
  fi

  home_dir="$(getent passwd "${user}" | cut -d: -f6)"
  if [[ -z "${home_dir}" || ! -d "${home_dir}" ]]; then
    continue
  fi

  for rc in .bashrc .profile .bash_profile .bash_login .zshrc; do
    rc_path="${home_dir}/${rc}"
    if [[ -f "${rc_path}" ]]; then
      cp -a "${rc_path}" "${rc_path}.bak-china-v2-$(date +%Y%m%d%H%M%S)"
      sed -i -E '/ProjectChina|projectchina|\/mnt\/ProjectChina|\/home\/pisitpong\/ProjectChina/s/^/# disabled by China-v2 setup: /' "${rc_path}"
    fi
  done

  bashrc_path="${home_dir}/.bashrc"
  touch "${bashrc_path}"
  if ! grep -q "china-v2-auto-cd.sh" "${bashrc_path}"; then
    cat >> "${bashrc_path}" <<'EOF'

# Auto-enter China-v2 for classroom users.
if [ -f /etc/profile.d/china-v2-auto-cd.sh ]; then
  . /etc/profile.d/china-v2-auto-cd.sh
fi
EOF
  fi
  chown "${user}:$(id -gn "${user}")" "${bashrc_path}" || true
done

echo "Done. Existing SSH sessions must reconnect. Existing terminal windows must open a new shell."
