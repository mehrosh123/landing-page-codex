export default function Footer() {
  return (
    <footer className="bg-white px-6 md:px-20 pt-20 pb-10 border-t border-gray-100">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
        <div className="space-y-6">
          <div className="text-2xl font-black">BRAND.</div>
          <p className="text-gray-500 leading-relaxed">Crafting digital experiences that matter since 2026.</p>
        </div>
        <div>
          <h4 className="font-bold text-gray-900 mb-6">Company</h4>
          <ul className="space-y-4 text-gray-500"><li>About</li><li>Careers</li><li>Contact</li></ul>
        </div>
        <div>
          <h4 className="font-bold text-gray-900 mb-6">Product</h4>
          <ul className="space-y-4 text-gray-500"><li>Features</li><li>Pricing</li><li>FAQ</li></ul>
        </div>
        <div>
          <h4 className="font-bold text-gray-900 mb-6">Social</h4>
          <ul className="space-y-4 text-gray-500"><li>Twitter</li><li>Instagram</li><li>LinkedIn</li></ul>
        </div>
      </div>
      <div className="flex flex-col md:flex-row justify-between items-center pt-10 border-t border-gray-50 text-gray-400 text-sm gap-4">
        <p>© 2026 Brand Inc. All rights reserved.</p>
        <div className="flex gap-8"><span>Privacy</span><span>Terms</span></div>
      </div>
    </footer>
  );
}