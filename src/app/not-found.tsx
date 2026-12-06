import Link from 'next/link';

export default function NotFound() {
  return (
    <main className='frame lost'>
      <p className='lost__code' aria-hidden='true'>
        404
      </p>
      <h1 className='section__title'>페이지를 찾을 수 없습니다</h1>
      <p>요청하신 페이지가 존재하지 않거나 이동되었을 수 있습니다.</p>
      <p>
        <Link className='btn' href='/'>
          홈으로 돌아가기
        </Link>
      </p>
    </main>
  );
}
