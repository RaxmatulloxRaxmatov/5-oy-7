import React, { useState } from 'react'
import { Button, Heading, Input, Text } from '../../components'
import { Loading, TwitterLogo } from '../../assets/images'
import { useCookies } from 'react-cookie';

const Login = () => {

  const [loading, setLoading] = useState(false);
  const [_cookies, setCookie] = useCookies(['token']);
  function handleLogin(e) {
    e.preventDefault();
    setLoading(true);

    const data = {
      email: e.target.email.value,
      password: e.target.password.value,
    };
    setTimeout(() => {
      setCookie("token",data)
    },1000)
  }

  return (
    <div className='w-[450px] h-[150vh] flex flex-col m-auto items-start'>
      <div className='flex justify-start mb-[36px] mt-[60px] w-full'>
        <img src={TwitterLogo} alt="Twitter Logo" />
      </div>

      <Heading clasList="flex justify-center" type="h1" title="Log in to Twitter" />

      <form onSubmit={handleLogin}>
        <Input clasList="mt-[36px]" name="email" type="i1" title="Phone number, email address" />
        <Input clasList="mt-[25px] mb-[25px]" name="password" type="i1" title="Password" />

        <Button type="b1" clasList="">
          {loading ? (
            <div className="w-full flex justify-center">
              <img className='scale-[1.2]' width={40} height={40} src={Loading} alt="Loading" />
            </div>
          ) : (
            "Log in"
          )}
        </Button>
      </form>

      <div className='flex gap-[167px] mt-[24px]'>
        <Text type="p1" title="Forgot password?" />
        <Text type="p1" title="Sign up to Twitter" />
      </div>
    </div>
  )
}

export default Login
