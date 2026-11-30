// Role-Based Access Control — single source of truth for what each role may do.
// The same rules are mirrored in Supabase RLS policies (supabase/schema.sql).

export const ROLES = {
  super_admin: { label: 'الأدمن الأساسي', labelEn: 'Super Admin' },
  editor: { label: 'محرر / أدمن', labelEn: 'Editor Admin' },
};

export const PERMISSIONS = {
  EDIT_TEXTS: 'edit_texts', // hero / about / vision texts
  EDIT_SERVICES: 'edit_services', // rename, description, specs, reference price
  ADD_CLIENTS: 'add_clients', // add new projects / clients
  MANAGE_SERVICES: 'manage_services', // add / delete services, toggle price visibility
  MANAGE_CLIENTS: 'manage_clients', // edit / delete existing clients
  EDIT_SETTINGS: 'edit_settings', // contact details, global price display, brand settings
  MANAGE_ADMINS: 'manage_admins', // add / remove admins and change roles
  MANAGE_TEAM: 'manage_team', // add / delete / reorder leadership cards, change photos
  MANAGE_GALLERY: 'manage_gallery', // add / delete / reorder work photos
  MANAGE_ACCREDITATIONS: 'manage_accreditations', // add / delete / reorder accreditation cards
};

const MATRIX = {
  super_admin: Object.values(PERMISSIONS),
  editor: [PERMISSIONS.EDIT_TEXTS, PERMISSIONS.EDIT_SERVICES, PERMISSIONS.ADD_CLIENTS],
};

export const can = (role, permission) => Boolean(role && MATRIX[role]?.includes(permission));

export class PermissionError extends Error {
  constructor(permission) {
    super(`ليست لديك صلاحية لتنفيذ هذا الإجراء (${permission})`);
    this.name = 'PermissionError';
  }
}

export const assertCan = (actor, permission) => {
  if (!can(actor?.role, permission)) throw new PermissionError(permission);
};
