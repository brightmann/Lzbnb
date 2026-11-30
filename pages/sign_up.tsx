import { NextPage } from "next";
import Link from "next/link";

// Registration is closed (owner signed up already).
const SignUp: NextPage = () => {
  return (
    <div className='wrapper'>
      <h1>注册已关闭</h1>
      <p>
        <Link href="/sign_in">
          <a>去登录</a>
        </Link>
      </p>
    </div>
  );
};

export default SignUp;
