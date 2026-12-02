import { MenuItem } from '@/types/menu';

// export const filterMenuByRole = (items: MenuItem[], role: 'student' | 'teacher'): MenuItem[] => {
//   return items
//     .filter(item => {
//       if (role === 'student') {
//          return item.type.includes('student') || item.type.includes('citizen');
//       }
//       return item.type.includes('teacher');
//     })
//     .map(item => ({
//       ...item,
//       children: filterMenuByRole(item.children ?? [], role)
//     }));
// };

export const filterMenuByRole = (menuItems: any, role: string) => {
  return menuItems
    .filter((item) => {
      // 1. Ensure type exists
      if (!item.type) return false;
      
      // 2. Split "student,teacher" into ["student", "teacher"]
      const roles = item.type.split(',').map((r: string) => r.trim());
      
      // 3. Check if the target role exists in that array
      return roles.includes(role);
    })
    .map((item) => ({
      ...item,
      // Recursive call for children
      children: item.children ? filterMenuByRole(item.children, role) : []
    }));
};