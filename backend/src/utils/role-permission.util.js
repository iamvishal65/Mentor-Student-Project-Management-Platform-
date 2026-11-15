const {
    Roles,
    Permissions
} = require("../enums/role.enum");

const RolePermissions = {
    [Roles.MENTOR]: [
        Permissions.CREATE_PROJECT,
        Permissions.EDIT_PROJECT,
        Permissions.DELETE_PROJECT,
        Permissions.REVIEW_PROJECT,
        Permissions.COMMENT,

        Permissions.MESSAGE,
    ],

    [Roles.ADMIN]: [
        Permissions.ADD_MENTOR,
        Permissions.REMOVE_MENTOR,
        permission.CHANGE_MENTOR_ROLE,
        Permissions.DELETE_PROJECT,

        Permissions.VIEW_ONLY,
    ],

    [Roles.USER]: [
        Permissions.CREATE_PROJECT,
        Permissions.EDIT_PROJECT,
        Permissions.DELETE_PROJECT,

        Permissions.COMMENT,
        Permissions.MESSAGE,
    ],
};

module.exports = RolePermissions;