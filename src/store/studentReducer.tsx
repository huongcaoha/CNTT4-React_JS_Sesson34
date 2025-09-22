import type { Action, Student } from "../utils/types";

const initialState: Student[] = [
    { id: 'SV001', name: 'Nguyễn Văn A', age: 20, gender: 'Nam' },
    { id: 'SV002', name: 'Nguyễn Văn B', age: 21, gender: 'Nữ' },
    { id: 'SV003', name: 'Nguyễn Văn C', age: 19, gender: 'Nam' },
];

export function studentReducer(state = initialState, action: Action) {
    switch (action.type) {
        case "ADD": {
            return [...state, action.payload]
        }
        case "EDIT": {
            return state.map((student: Student) => {
                if (student.id === action.payload.id) {
                    return action.payload;
                } else {
                    return student;
                }
            })
        }
        case "DELETE": {
            return state.filter((student: Student) => student.id !== action.payload.id)
        }
        default:
            return state;

    }
}