import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 text-white mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4 text-orange-400">🌮 Street Food World</h3>
            <p className="text-gray-400">
              Discover authentic street food flavors from around the globe. From Asia to Africa, we bring the world to your plate.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4 text-orange-400">Explore</h4>
            <ul className="space-y-2">
              <li><Link href="/foods" className="text-gray-400 hover:text-orange-400 transition-colors">Street Foods</Link></li>
              <li><Link href="/sauces" className="text-gray-400 hover:text-orange-400 transition-colors">Sauces</Link></li>
              <li><Link href="/complements" className="text-gray-400 hover:text-orange-400 transition-colors">Complements</Link></li>
              <li><Link href="/checkout" className="text-gray-400 hover:text-orange-400 transition-colors">Order Now</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4 text-orange-400">Support</h4>
            <ul className="space-y-2">
              <li><Link href="/faq" className="text-gray-400 hover:text-orange-400 transition-colors">FAQ</Link></li>
              <li><Link href="/faq#contact" className="text-gray-400 hover:text-orange-400 transition-colors">Contact Us</Link></li>
              <li><a href="#" className="text-gray-400 hover:text-orange-400 transition-colors">Delivery Info</a></li>
              <li><a href="#" className="text-gray-400 hover:text-orange-400 transition-colors">Terms & Conditions</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4 text-orange-400">Connect</h4>
            <p className="text-gray-400 mb-4">Follow us for daily food inspiration!</p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-orange-400 transition-colors text-2xl">📘</a>
              <a href="#" className="text-gray-400 hover:text-orange-400 transition-colors text-2xl">📷</a>
              <a href="#" className="text-gray-400 hover:text-orange-400 transition-colors text-2xl">🐦</a>
              <a href="#" className="text-gray-400 hover:text-orange-400 transition-colors text-2xl">📺</a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2025 Street Food World. All rights reserved. Made with ❤️ for food lovers worldwide.</p>
        </div>
      </div>
    </footer>
  );
}
