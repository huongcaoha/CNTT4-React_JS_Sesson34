import type { ErrorForm, Student } from '../utils/types';
import StudentForm from '../components/StudentForm';
import StudentList from '../components/StudentList';
import Toolbar from '../components/Toolbar';
import { useDispatch, useSelector } from 'react-redux';
import type { rootState } from '../store/stores';
import { useState } from 'react';




const StudentManagement = () => {
  const students = useSelector((state: rootState) => state.students);
  const dispatch = useDispatch();
  const [idUpdate, setIdUpdate] = useState("")
  const [studentFormError, setStudentFormError] = useState<ErrorForm>({
    id: "",
    name: "",
    age: "",
    gender: "",
    birthday: "",
    hometown: "",
    address: ""
  })
  const [form, setForm] = useState<Student>({
    id: '',
    name: '',
    age: 0,
    gender: 'Nam',
    birthday: '',
    hometown: '',
    address: '',
  });
  const checkFormValid = (student: Student) => {
    let isValid = true;
    if (!student.id) {
      setStudentFormError(prev => ({ ...prev, id: "Mã sinh viên không được để trống" }));
      isValid = false;

    }
    if (!student.age || student.age <= 0) {
      setStudentFormError(prev => ({ ...prev, age: "Tuổi sinh viên không được để trống và phải lớn hơn 0" }));
      isValid = false;

    }

    if (!student.name) {
      setStudentFormError(prev => ({ ...prev, name: "Tên sinh viên không được để trống" }))
      isValid = false;

    }
    if (!student.birthday) {
      setStudentFormError(prev => ({ ...prev, birthday: "Birthday sinh viên không được để trống" }))
      isValid = false;

    }
    if (!student.hometown) {
      setStudentFormError(prev => ({ ...prev, hometown: "Nơi sinh không được để trống" }))
      isValid = false;

    }
    if (!student.address) {
      setStudentFormError(prev => ({ ...prev, address: "Địa chỉ không được để trống" }))
      isValid = false;

    }
    return isValid;
  }

  const handleAddStudent = (student: Student) => {
    const isValid = checkFormValid(student);
    if (isValid) {
      if (idUpdate) {
        dispatch({
          type: 'EDIT',
          payload: student
        });
        setIdUpdate("");
        alert("Cập nhật thông tin thành công")
      } else {
        dispatch({
          type: 'ADD',
          payload: student
        });
        alert("Thêm mới sinh viên thành công")
      }
    }
    return isValid;


  };

  const handleCancelUpdate = () => {
    setIdUpdate("");
    setForm(
      {
        id: '',
        name: '',
        age: 0,
        gender: 'Nam',
        birthday: '',
        hometown: '',
        address: '',
      }
    )
    setStudentFormError({
      id: "",
      name: "",
      age: "",
      gender: "",
      birthday: "",
      hometown: "",
      address: ""
    })
  }

  const updateForm = (id: string) => {
    const oldStudent = students.find(s => s.id === id);
    console.log(oldStudent);

    if (oldStudent) {
      setForm(oldStudent);
      setIdUpdate(id);
    } else {
      alert("Sinh viên không tồn tại");
    }
  }



  const handleSearch = (keyword: string) => {
    console.log(keyword);

  };

  const handleDelete = (id: string) => {
    const isConfirm = confirm("Bạn có chắc chắn muốn xóa sinh viên này không?");
    if (isConfirm) {
      const oldStudent = students.find(s => s.id === id);
      if (oldStudent) {
        dispatch({
          type: 'DELETE',
          payload: oldStudent
        });
      } else {
        alert("Sinh viên không tồn tại");
      }
    }
  }

  return (
    <div className="flex gap-6 p-6">
      <div className="flex-1">
        <Toolbar onSearch={handleSearch} />
        <StudentList students={students} onDelete={handleDelete} onUpdate={updateForm} />
      </div>
      <StudentForm onSubmit={handleAddStudent} errorForm={studentFormError}
        form={form} setForm={setForm} idUpdate={idUpdate} handleCancelUpdate={handleCancelUpdate} />
    </div>
  );
};

export default StudentManagement;
