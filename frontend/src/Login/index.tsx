'use client'
import React, { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Image from 'next/image';
import CustomInput from '../shared/components/form/CustomInput';
import { Eye, EyeClosed } from 'lucide-react';
import { Field, FormikProvider, useFormik } from 'formik';
import { usePathname, useRouter } from 'next/navigation';
import { loginSchema } from './utils/schema';
import { useLogin } from './hooks/useLogin';

const Login = () => {
  const router = useRouter();
  const pathname = usePathname();

  const [isVisible, setIsVisible] = useState(false);
  const toggleVisibility = () => setIsVisible(!isVisible);

  const { userLogin, isSuccess, isPending } = useLogin();

  const registerSubmit = useFormik({
    initialValues: {
      email: "",
      password: "",
    },
    validationSchema: loginSchema,
    onSubmit: (values) => {
      const { email, password } = values;
      const valuesToSend = {
        email: email.trim(),
        password
      };

      userLogin(valuesToSend)
    }
  })

  useEffect(() => {
    if(isSuccess) {
      router.push('/dashboard');
    }
  }, [isSuccess]);

  return (
    <main
      className='w-screen min-h-[1000px] sm:min-h-[700px] h-screen flex flex-col-reverse sm:flex-row justify-center items-center p-[40px] gap-[8.125vw] text-default bg-white'
    >
      <section className='flex flex-col justify-center items-center gap-8'>
        <div className='w-full flex flex-col items-center sm:items-start'>
          <p className='font-extrabold'>
            Iniciar session
          </p>
          <p className='font-thin'>
            Bienvenido
          </p>
        </div>
        <form className='w-[60vw] min-w-[225px] sm:w-[38vw] sm: max-w-[350px] h-fit flex flex-col justify-center items-center gap-6'>
          <FormikProvider value={registerSubmit} >
            <Field
              name="email"
              type="email"
              placeholder="Email"
              component={CustomInput}
              isInvalid={
                registerSubmit.errors.email &&
                registerSubmit.touched.email
              }
              errorMessage={registerSubmit.errors.email}
              className="border-secondary w-[330px]"
            />

            <Field
              name="password"
              type={isVisible ? "text" : "password"}
              placeholder="Contraseña"
              component={CustomInput}
              endContent={
                <button className="focus:outline-none" type="button" onClick={toggleVisibility}>
                  {isVisible ? (
                    <Eye className="w-6 text-neutral-500" />
                  ) : (
                    <EyeClosed className="w-6 text-neutral-500" />
                  )}
                </button>
              }
              isInvalid={
                registerSubmit.errors.password &&
                registerSubmit.touched.password
              }
              errorMessage={registerSubmit.errors.password}
              className="border-secondary w-[330px]"
            />

            <Button
              asChild
              size="lg"
              className="w-full mt-10 font-bold rounded-full bg-black hover:bg-primary-500"
              // onClick={() => registerSubmit.handleSubmit()}
              disabled={isPending}
            >
              <Link href={`${pathname !== '/login' ? '/dashboard' : '/mi-fundacion'}`}>Iniciar sesión</Link>
            </Button>
          </FormikProvider>
        </form>
        {pathname !== '/login' &&
        <p className='font-thin text-sm'>
          Eres una fundación &nbsp;
          <Link
            href="/login"
            className='font-extrabold text-default'
          >
            Ingresa por aquí
          </Link>
        </p>}
      </section>
      <Image
        src='/login.png'
        width={500}
        height={500}
        className={`sm:w-[35.156vw] sm:h-[35.156vw] w-[50vw] h-[50vw] ${pathname === '/login' && 'grayscale'}`}
        alt="Login illustration"
      />
    </main>
  );
};

export default Login;