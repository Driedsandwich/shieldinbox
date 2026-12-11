import arrow from 'lucide-static/icons/arrow-right.svg?raw';
import check from 'lucide-static/icons/check.svg?raw';
import close from 'lucide-static/icons/x.svg?raw';
import cpu from 'lucide-static/icons/cpu.svg?raw';
import download from 'lucide-static/icons/download.svg?raw';
import file from 'lucide-static/icons/file-text.svg?raw';
import flask from 'lucide-static/icons/flask-conical.svg?raw';
import inbox from 'lucide-static/icons/inbox.svg?raw';
import lock from 'lucide-static/icons/lock-keyhole.svg?raw';
import message from 'lucide-static/icons/message-circle.svg?raw';
import pencil from 'lucide-static/icons/pencil-line.svg?raw';
import shield from 'lucide-static/icons/shield-check.svg?raw';
import sparkles from 'lucide-static/icons/sparkles.svg?raw';
import trash from 'lucide-static/icons/trash-2.svg?raw';
import upload from 'lucide-static/icons/upload.svg?raw';

const icons = { arrow, check, close, cpu, download, file, flask, inbox, lock, message, pencil, shield, sparkles, trash, upload };

export function icon(name) {
  return icons[name].replace('<svg', '<svg aria-hidden="true" focusable="false"');
}
