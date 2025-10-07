import React, { useState } from "react";
import { useForm, SubmitHandler } from "react-hook-form";

type FormValues = {
  name: string;
  email: string;
  password: string;
};

const RegisterForm: React.FC = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>();

  // ✅ State lưu danh sách user vừa đăng ký
  const [users, setUsers] = useState<FormValues[]>([]);

  const onSubmit: SubmitHandler<FormValues> = (data) => {
    console.log("Dữ liệu form:", data);
    setUsers((prev) => [...prev, data]);
    reset(); // reset form sau khi submit
  };

  return (
    <div style={{ maxWidth: 500, margin: "auto", padding: 20 }}>
      <h2>Form Đăng Ký (React Hook Form + TypeScript)</h2>
      <form onSubmit={handleSubmit(onSubmit)}>
        {/* Tên */}
        <div>
          <label>Tên:</label>
          <input
            {...register("name", { required: "Vui lòng nhập tên" })}
            placeholder="Nhập tên..."
          />
          {errors.name && (
            <p style={{ color: "red" }}>{errors.name.message}</p>
          )}
        </div>

        {/* Email */}
        <div>
          <label>Email:</label>
          <input
            type="email"
            {...register("email", {
              required: "Vui lòng nhập email",
              pattern: {
                value: /^[^@]+@[^@]+\.[^@]+$/,
                message: "Email không hợp lệ",
              },
            })}
            placeholder="Nhập email..."
          />
          {errors.email && (
            <p style={{ color: "red" }}>{errors.email.message}</p>
          )}
        </div>

        {/* Mật khẩu */}
        <div>
          <label>Mật khẩu:</label>
          <input
            type="password"
            {...register("password", {
              required: "Vui lòng nhập mật khẩu",
              minLength: {
                value: 6,
                message: "Mật khẩu ít nhất 6 ký tự",
              },
            })}
            placeholder="Nhập mật khẩu..."
          />
          {errors.password && (
            <p style={{ color: "red" }}>{errors.password.message}</p>
          )}
        </div>

        {/* Buttons */}
        <div style={{ marginTop: 10 }}>
          <button type="submit">Đăng ký</button>
          <button
            type="button"
            onClick={() => reset()}
            style={{ marginLeft: 10 }}
          >
            Reset
          </button>
        </div>
      </form>

      {/* ✅ Hiển thị danh sách user đã đăng ký */}
      {users.length > 0 && (
        <div style={{ marginTop: 20 }}>
          <h3>Danh sách người dùng:</h3>
          <ul>
            {users.map((u, index) => (
              <li key={index}>
                <strong>{u.name}</strong> – {u.email}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default RegisterForm;
