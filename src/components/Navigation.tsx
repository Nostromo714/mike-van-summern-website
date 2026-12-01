import { siFacebook, siInstagram, siYoutube, siSoundcloud } from "simple-icons";
function Navigation() {
  return (
    <nav className="bg-slate-950 w-full">
      <div className="flex items-center justify-between w-full ">
        <div>
          <h1 className="text-5xl font-bold text-stone-300 p-12">
            MIKE VANSUMMERN
          </h1>
        </div>
        <div>
          {/* Navigation list item styles are defined in index.css */}
          <ul className="flex text-1xl text-stone-400 mr-6">
            <li>HOME</li>
            <li>ROOTS</li>
            <li>MUSIC</li>
            <li>LIVE</li>
            <li>MEDIA</li>
            <li>CONTACT</li>
          </ul>
        </div>
        <div className="flex gap-4 ">
          <a href="https://www.instagram.com/mikevansummern/">
            <svg viewBox="0 0 24 24" className="text-stone-400 w-5 h-5">
              <path d={siInstagram.path} fill="currentColor" />
            </svg>
          </a>
          <a href="https://www.facebook.com/mike.vansummern">
            <svg viewBox="0 0 24 24" className="text-stone-400 w-5 h-5 ">
              <path d={siFacebook.path} fill="currentColor" />
            </svg>
          </a>
          <a href="https://www.youtube.com/@mikevansummern7509">
            <svg viewBox="0 0 24 24" className="text-stone-400 w-5 h-5  ">
              <path d={siYoutube.path} fill="currentColor" />
            </svg>
          </a>
          <a href="https://soundcloud.com/mike-van-summern">
            <svg viewBox="0 0 24 24" className="text-stone-400 w-5 h-5 mr-6 ">
              <path d={siSoundcloud.path} fill="currentColor" />
            </svg>
          </a>
        </div>
      </div>
    </nav>
  );
}

export default Navigation;