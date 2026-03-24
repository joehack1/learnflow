import { useCallback, useState } from 'react';
import Navbar from './components/Navbar';
import Notification from './components/Notification';
import Home from './pages/Home';
import CourseDetail from './pages/CourseDetail';
import Learn from './pages/Learn';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import MyCourses from './pages/MyCourses';
import { grad } from './theme';

export default function App() {
  const [page, setPage] = useState('home');
  const [course, setCourse] = useState(null);
  const [cart, setCart] = useState([]);
  const [owned, setOwned] = useState([]);
  const [notif, setNotif] = useState(null);

  const notify = useCallback((msg, type = 'success') => {
    setNotif({ msg, type });
    setTimeout(() => setNotif(null), 3000);
  }, []);

  const addToCart = useCallback((item) => {
    if (cart.find((entry) => entry.id === item.id) || owned.find((entry) => entry.id === item.id)) {
      notify('Already in cart or owned!', 'info');
      return;
    }

    setCart((prev) => [...prev, item]);
    notify(`"${item.title}" added to cart`);
  }, [cart, notify, owned]);

  const removeFromCart = (id) => setCart((prev) => prev.filter((item) => item.id !== id));

  const goDetail = (item) => {
    setCourse(item);
    setPage('detail');
  };

  const goLearn = (item) => {
    setCourse(item);
    setPage('learn');
  };

  const completePurchase = () => {
    setOwned((prev) => [...prev, ...cart]);
    setCart([]);
    notify('Payment successful! Courses unlocked!');
    setPage('my-courses');
  };

  const renderPage = () => {
    switch (page) {
      case 'home':
        return (
          <Home
            purchased={owned}
            onAdd={addToCart}
            onDetail={goDetail}
            onLearn={goLearn}
          />
        );
      case 'detail':
        return (
          <CourseDetail
            course={course}
            owned={!!owned.find((item) => item.id === course?.id)}
            onBack={() => setPage('home')}
            onAdd={() => {
              addToCart(course);
              setPage('cart');
            }}
            onLearn={() => goLearn(course)}
          />
        );
      case 'learn':
        return <Learn course={course} onBack={() => setPage('my-courses')} />;
      case 'cart':
        return (
          <Cart
            cart={cart}
            onRemove={removeFromCart}
            onCheckout={() => setPage('checkout')}
            onBrowse={() => setPage('home')}
          />
        );
      case 'checkout':
        return (
          <Checkout
            cart={cart}
            onSuccess={completePurchase}
            onBack={() => setPage('cart')}
          />
        );
      case 'my-courses':
        return (
          <MyCourses
            purchased={owned}
            onLearn={goLearn}
            onBrowse={() => setPage('home')}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div style={{ minHeight: '100vh', background: '#04050a', color: '#fff', fontFamily: "'Syne', sans-serif" }}>
      <Notification notification={notif} />
      <Navbar page={page} setPage={setPage} cartCount={cart.length} />

      <main key={page} className="page-enter">
        {renderPage()}
      </main>

      <footer style={{
        textAlign: 'center',
        padding: '32px 24px',
        borderTop: '1px solid rgba(255,255,255,0.05)',
        color: '#444',
        fontSize: 13,
      }}>
        <span style={{
          background: grad.cyanPink,
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          fontWeight: 900,
          fontFamily: "'Orbitron', sans-serif",
        }}>
          LearnFlow
        </span>
        {' '}| Learn. Build. Grow. | Copyright {new Date().getFullYear()}
      </footer>
    </div>
  );
}
