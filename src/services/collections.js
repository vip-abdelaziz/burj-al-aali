// Editable list collections: one config per table. Shared by the service layer,
// the admin dashboard and the Supabase seed generator so they never drift apart.
//
//   editPerm    — may edit the whitelisted `editorFields` of existing items
//   managePerm  — may also add / delete / reorder and edit every field
//   columns     — JS field → database column (anything not listed maps 1:1)

import { PERMISSIONS as P } from '../lib/permissions.js';
import {
  DEFAULT_SERVICES, DEFAULT_CERTIFICATES, DEFAULT_PLANS, DEFAULT_TEAM, DEFAULT_GALLERY,
  DEFAULT_ACCREDITATIONS, DEFAULT_MEP,
} from '../data/companyData.js';

export const COLLECTIONS = {
  services: {
    table: 'services_products',
    defaults: DEFAULT_SERVICES,
    editPerm: P.EDIT_SERVICES,
    managePerm: P.MANAGE_SERVICES,
    editorFields: ['title', 'titleEn', 'summary', 'specs', 'referencePrice'],
    columns: { titleEn: 'title_en', referencePrice: 'reference_price', showPrice: 'show_price', sortOrder: 'sort_order' },
    fields: ['id', 'icon', 'title', 'titleEn', 'summary', 'specs', 'referencePrice', 'showPrice', 'sortOrder'],
  },
  certificates: {
    table: 'certificates',
    defaults: DEFAULT_CERTIFICATES,
    editPerm: P.EDIT_SERVICES,
    managePerm: P.MANAGE_SERVICES,
    editorFields: ['tag', 'title', 'price', 'unit', 'points', 'cta'],
    columns: { showPrice: 'show_price', sortOrder: 'sort_order' },
    fields: ['id', 'tag', 'title', 'price', 'unit', 'points', 'cta', 'showPrice', 'sortOrder'],
  },
  plans: {
    table: 'maintenance_plans',
    defaults: DEFAULT_PLANS,
    editPerm: P.EDIT_SERVICES,
    managePerm: P.MANAGE_SERVICES,
    editorFields: ['tag', 'title', 'price', 'points', 'cta'],
    columns: { sortOrder: 'sort_order' },
    fields: ['id', 'tag', 'title', 'price', 'points', 'cta', 'featured', 'sortOrder'],
  },
  mep: {
    table: 'mep_groups',
    defaults: DEFAULT_MEP,
    editPerm: P.EDIT_SERVICES,
    managePerm: P.MANAGE_SERVICES,
    editorFields: ['title', 'items'],
    columns: { sortOrder: 'sort_order' },
    fields: ['id', 'title', 'items', 'sortOrder'],
  },
  team: {
    table: 'team_members',
    defaults: DEFAULT_TEAM,
    editPerm: P.EDIT_TEXTS,
    managePerm: P.MANAGE_TEAM,
    editorFields: ['name', 'role', 'bio'],
    columns: { photoUrl: 'photo_url', sortOrder: 'sort_order' },
    fields: ['id', 'name', 'role', 'bio', 'photoUrl', 'sortOrder'],
  },
  gallery: {
    table: 'gallery_items',
    defaults: DEFAULT_GALLERY,
    editPerm: P.EDIT_TEXTS,
    managePerm: P.MANAGE_GALLERY,
    editorFields: ['caption'],
    columns: { imageUrl: 'image_url', sortOrder: 'sort_order' },
    fields: ['id', 'imageUrl', 'caption', 'sortOrder'],
  },
  accreditations: {
    table: 'accreditations',
    defaults: DEFAULT_ACCREDITATIONS,
    editPerm: P.EDIT_TEXTS,
    managePerm: P.MANAGE_ACCREDITATIONS,
    editorFields: ['title', 'text', 'status'],
    columns: { sortOrder: 'sort_order' },
    fields: ['id', 'title', 'text', 'status', 'sortOrder'],
  },
};

export const COLLECTION_KEYS = Object.keys(COLLECTIONS);

const col = (cfg, f) => cfg.columns[f] || f;

export const toRow = (cfg, item) =>
  Object.fromEntries(cfg.fields.filter((f) => item[f] !== undefined).map((f) => [col(cfg, f), item[f] === '' ? null : item[f]]));

export const fromRow = (cfg, row) =>
  Object.fromEntries(cfg.fields.map((f) => [f, row[col(cfg, f)] ?? (f === 'points' || f === 'items' || f === 'specs' ? [] : '')]));

export const editorColumns = (cfg) => cfg.editorFields.map((f) => col(cfg, f));
