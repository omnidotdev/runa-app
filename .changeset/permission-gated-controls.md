---
"@omnidotdev/runa-app": patch
---

Task and comment controls now match who may use them. Members see edit, move, delete, due date, and label controls (and can drag the card) only on tasks they wrote; workspace admins and owners keep them on every task. Any workspace member can change the assignees of any task, from the board or the task page. Comment edit and delete show for the comment's author, and workspace admins can now edit or delete anyone's comment (marked "Admin"). A file on a task can be removed by whoever uploaded it. Deleting a task, comment, or file asks first and names what will be deleted, and any change that does not go through shows an error instead of failing silently.
