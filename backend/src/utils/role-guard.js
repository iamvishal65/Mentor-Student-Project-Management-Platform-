const { Permissions } = require("../enums/role.enum");
const { UnauthorizedException } = require("./appError");
const RolePermissions = require("./role-permission");

const roleGuard = (role, requiredPermissions) => {
    const permissions = RolePermissions[role];

    // Role doesn't exist
    if (!permissions) {
        throw new UnauthorizedException(
            "Invalid role"
        );
    }

    // Check whether the role has all required permissions
    const hasPermission = requiredPermissions.every(
        (permission) => permissions.includes(permission)
    );

    if (!hasPermission) {
        throw new UnauthorizedException(
            "You do not have the necessary permissions to perform this action"
        );
    }
};

module.exports = roleGuard;