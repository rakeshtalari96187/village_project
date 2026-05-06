export const createuservalidationschema = {
    user_name:{
        notEmpty: {
            errorMessage: "user name must not be Empty"
        },
        isLength: {
            options: { min: 3, max: 12 },
            errorMessage: "user name length must be b/w 3 and 12 characters"
        },
        isString: {
            errorMessage: "user name must be a string"
        }
    },
    age: {
        notEmpty: {
            errorMessage: "age name must not be empty"
        }
    }
}