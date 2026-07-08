import React from 'react';
import { useForm } from 'react-hook-form';
import type { LoginRequest } from '../interfaces/LoginRequest';
//import { serviceLogin } from '../service/AuthService';

function Login() {

  const {
    register,
    handleSubmit,
    reset
  } = useForm<LoginRequest>();

  const onSubmit = async (data: LoginRequest) => {
    try {
      console.log(data);
      //const response = await serviceLogin(data);
      //console.log(response);
      reset();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <>
      <h1>Login</h1>

      <form onSubmit={handleSubmit(onSubmit)}>

        <label htmlFor="email">Enter Email:</label>
        <input
          {...register("email")}
          type="email"
          id="email"
          placeholder="Enter email"
        />

        <label htmlFor="password">Enter Password:</label>
        <input
          {...register("password")}
          type="password"
          id="password"
          placeholder="Enter password"
        />

        <button type="submit">Login</button>

      </form>
    </>
  );
}

export default Login;