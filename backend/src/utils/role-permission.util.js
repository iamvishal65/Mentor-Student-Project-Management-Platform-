
import { Roles, Permissions } from "../enums/role.enum";

export const RolePermissions = {
  OWNER: [
    // Members
    Permissions.ADD_MEMBER,
    Permissions.CHANGE_MEMBER_ROLE,
    Permissions.REMOVE_MEMBER,

    // Projects
    Permissions.CREATE_PROJECT,
    Permissions.EDIT_PROJECT,
    Permissions.DELETE_PROJECT,
    Permissions.VIEW_PROJECT,
  ],

  

  MEMBER: [
    // Projects
    Permissions.VIEW_PROJECT,

    // Repositories
    Permissions.VIEW_REPOSITORY,
    Permissions.CREATE_REPOSITORY,
    Permissions.EDIT_REPOSITORY,
  ],

  REVIEWER: [
    // Projects
    Permissions.VIEW_PROJECT,
    Permissions.DELETE_PROJECT,

    // Reviews
    Permissions.REVIEW_PROJECT,
    Permissions.RATE_PROJECT,
    
  ],

  VIEWER: [
    Permissions.VIEW_PROJECT,
    Permissions.VIEW_REPOSITORY,
  ],
};


module.exports = RolePermissions;