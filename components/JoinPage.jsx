import { Link } from 'react-router-dom';

function JoinPage() {
  return (
    <section className="section page-section auth auth-single">
      <div>
        <span className="eyebrow">Join</span>
        <h2>회원가입</h2>
        <form>
          <label>
            이름
            <input type="text" placeholder="홍길동" />
          </label>
          <label>
            이메일
            <input type="email" placeholder="user@example.com" />
          </label>
          <label>
            비밀번호
            <input type="password" placeholder="8자 이상" />
          </label>
          <button type="button" className="primary-button wide">
            가입하기
          </button>
        </form>
        <p className="form-link">
          이미 계정이 있나요? <Link to="/login">로그인</Link>
        </p>
      </div>
    </section>
  );
}

export default JoinPage;
