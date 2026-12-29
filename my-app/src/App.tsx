export default function App() {
  return (
    <>
      <h1>안녕, 리액트!</h1>
      <Profile />
      <hr />
      <Feed />
    </>
  );
}

function Profile() {
  const user = { name: ' 기순 ', age: 33, isAdmin: true };
  return (
    <>
      <h2 className="name">{user.name}</h2>
      <p style={{ color: user.isAdmin ? 'crimson' : 'gray' }}>
        나이 : {user.age} 살 / 내년이면 {user.age + 1} 살
      </p>
      <img src="/avatar.png" alt=" 프로필 " />
    </>
  );
}

type CardProps = {
  title: string;
  author: string;
  likes?: number;
};

function PostCard({ title, author, likes = 0 }: CardProps) {
  return (
    <article className="card">
      <h3>{title}</h3>
      <p className="muted">by {author} · ♥ {likes}</p>
    </article>
  );
}

function Feed() {
  return (
    <>
      <PostCard title=" 리액트 시작하기 " author=" 기순 " likes={42} />
      <PostCard title="Vite 가 빠른 이유 " author=" 민지 " />
    </>
  );
}