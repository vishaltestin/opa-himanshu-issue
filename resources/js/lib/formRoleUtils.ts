import { ProfileFormValues } from '@/schema/profileSchema';

export const profileFieldRules = {
    student: {
        api: '/welcome-profile',
        // showGrade: true,
        // showSchool: true,
        showOccupation: false,
    },

    teacher: {
        api: '/welcome-profile',
        // showGrade: false,
        // showSchool: true,
        showOccupation: false,
    },

    citizen: {
        api: '/citizen-profile',
        // showGrade: false,
        // showSchool: false,
        showOccupation: true,
    },
};

export const normalizeWelcomePayload = (
    values: ProfileFormValues,
    rules: {
        // showGrade: boolean;
        // showSchool: boolean;
        showOccupation: boolean;
    },
) => {
    return {
        name: values.name || '',
        // state: values.state || '',
        // gender: values.gender || '',
        // age: values.age || '',

        // GRADE
        // grade: rules.showGrade
        //     ? values.grade || ''
        //     : 'N/A',

        // SCHOOL
        // school_name: rules.showSchool
        //     ? values.school_name || ''
        //     : 'N/A',

        // OCCUPATION
        occupation: rules.showOccupation
            ? values.occupation || '' // visible → empty allowed
            : 'N/A', // hidden → N/A

        unique_code: values.unique_code || 'no',

        code: values.unique_code === 'yes' ? values.code || '' : 'N/A',

        // bio: values.bio || '',
    };
};
