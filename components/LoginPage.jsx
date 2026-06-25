import { Link } from 'react-router-dom';

function LoginPage() {
  return (
    <section className="section page-section auth auth-single">
      <div>
        <span className="eyebrow">Member</span>
        <h2>로그인</h2>
        <form>
          <label>
            아이디
            <input type="text" placeholder="아이디" />
          </label>
          <label>
            비밀번호
            <input type="password" placeholder="비밀번호" />
          </label>
          <button type="button" className="primary-button wide">
            로그인
          </button>
        </form>
        <div className="account-links">
          <Link to="/find-id">아이디 찾기</Link>
          <span></span>
          <Link to="/find-password">비밀번호 찾기</Link>
        </div>
        <p className="form-link">
          아직 계정이 없나요? <Link to="/join">회원가입</Link>
        </p>
      </div>
    </section>
  );
}

export default LoginPage;
