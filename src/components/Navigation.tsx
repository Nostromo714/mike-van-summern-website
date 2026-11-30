import { siFacebook, siInstagram, siYoutube, siSoundcloud } from "simple-icons";
function Navigation() {
  return (
    <nav className="bg-black">
      <div className="flex items-center justify-between w-full">
        <div>
          <h1 className="text-3xl font-bold text-amber-400 p-12">
            Mike vanSummern
          </h1>
        </div>
        <div>
          {/* Navigation list item styles are defined in index.css */}
          <ul className="flex text-2xl font-bold text-amber-400 mr-6">
            <li>Home</li>
            <li>Roots</li>
            <li>Music</li>
            <li>Live</li>
            <li>Media</li>
            <li>Contact</li>
          </ul>
        </div>
        <div className="flex gap-4 bg-black ">
          <a href="https://www.instagram.com/mikevansummern/">
            <svg viewBox="0 0 24 24" className="text-amber-400 w-8 h-8">
              <path d={siInstagram.path} fill="currentColor" />
            </svg>
          </a>
          <a href="https://www.facebook.com/mike.vansummern">
            <svg viewBox="0 0 24 24" className="text-amber-400 w-8 h-8 ">
              <path d={siFacebook.path} fill="currentColor" />
            </svg>
          </a>
          <a href="https://www.youtube.com/@mikevansummern7509">
            <svg viewBox="0 0 24 24" className="text-amber-400 w-8 h-8  ">
              <path d={siYoutube.path} fill="currentColor" />
            </svg>
          </a>
          <a href="https://soundcloud.com/mike-van-summern">
            <svg viewBox="0 0 24 24" className="text-amber-400 w-8 h-8 mr-6 ">
              <path d={siSoundcloud.path} fill="currentColor" />
            </svg>
          </a>
        </div>
      </div>
    </nav>
  );
}

export default Navigation;