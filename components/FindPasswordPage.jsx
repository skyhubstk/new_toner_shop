import { Link } from 'react-router-dom';

function FindPasswordPage() {
  return (
    <section className="section page-section auth auth-single">
      <div>
        <span className="eyebrow">Find Password</span>
        <h2>비밀번호 찾기</h2>
        <form>
          <label>
            아이디
            <input type="text" placeholder="아이디" />
          </label>
          <label>
            이메일
            <input type="email" placeholder="가입한 이메일" />
          </label>
          <button type="button" className="primary-button wide">
            임시 비밀번호 받기
          </button>
        </form>
        <p className="form-link">
          로그인 화면으로 돌아가기 <Link to="/login">로그인</Link>
        </p>
      </div>
    </section>
  );
}

export default FindPasswordPage;
