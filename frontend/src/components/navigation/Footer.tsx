import bemkm25Logo from '../../assets/img/bemkm25-logo-text-dark.svg';
import logoMobile from '../../assets/img/logo-mobile.svg';

const Footer = () => {
  
  return (
    <footer className="bg-gradient-to-r from-[#DBBA7B] to-[#BC9A56] text-black font-poppins py-[81px]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-[105px]">
        {/* Mobile Layout */}
        <div className="block md:hidden">
          <div className="flex flex-col items-center space-y-6 text-center">
            {/* Logo */}
            <div className="flex justify-center">
              <img 
                src={logoMobile} 
                alt="BEM KM UGM 2025 Logo" 
                className="h-30 w-auto" 
              />
            </div>
            
            {/* All Rights Reserved */}
            <p className="text-sm">All Rights Reserved</p>
            
            {/* Address */}
            <div className="text-sm leading-relaxed">
              <a 
                href="https://maps.app.goo.gl/LboXATMvaFSduoRC6" 
                className="hover:text-[#443924]" 
                target="_blank" 
                rel="noopener noreferrer">
                  Blok E5, Jl. Yacaranda, Blimbing Sari,<br/>
                  Caturtunggal, Kec. Depok, Kabupaten<br/>
                  Sleman,<br/>
                  Daerah Istimewa Yogyakarta 55281
                </a>
            </div>
            
            {/* Connect with Us */}
            <div className="flex flex-col items-center space-y-4">
              <h3 className="text-lg font-bold">Connect with Us</h3>
              <div className="flex space-x-3 justify-center">
                <a 
                  href="mailto:bemkm@mail.ugm.ac.id" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-black hover:text-gray-700 bg-black bg-opacity-10 p-2 rounded-md"
                >
                  <span className="sr-only">Email</span>
                  <svg className="h-6 w-6 text-gold-1" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20,4H4C2.895,4,2,4.895,2,6v12c0,1.105,0.895,2,2,2h16c1.105,0,2-0.895,2-2V6C22,4.895,21.105,4,20,4z M20,8.236l-8,4.882 L4,8.236V6h16V8.236z" />
                  </svg>
                </a>
                
                <a 
                  href="https://wa.me/6285800567406" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-black hover:text-gray-700 bg-black bg-opacity-10 p-2 rounded-md"
                >
                  <span className="sr-only">WhatsApp</span>
                  <svg className="h-6 w-6 text-gold-1" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                </a>
                
                <a 
                  href="https://www.instagram.com/bemkm_ugm/" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-black hover:text-gray-700 bg-black bg-opacity-10 p-2 rounded-md"
                >
                  <span className="sr-only">Instagram</span>
                  <svg className="h-6 w-6 text-gold-1" fill="currentColor" viewBox="0 0 18 18">
                    <path d="M9 0C12.5951 0 14.3928 -0.000195332 15.6875 0.856445C16.2657 1.239 16.761 1.73434 17.1436 2.3125C18.0002 3.60723 18 5.40493 18 9C18 12.5951 18.0002 14.3928 17.1436 15.6875C16.761 16.2657 16.2657 16.761 15.6875 17.1436C14.3928 18.0002 12.5951 18 9 18C5.40493 18 3.60723 18.0002 2.3125 17.1436C1.73434 16.761 1.239 16.2657 0.856445 15.6875C-0.000195332 14.3928 0 12.5951 0 9C0 5.40493 -0.000195531 3.60723 0.856445 2.3125C1.239 1.73434 1.73434 1.239 2.3125 0.856445C3.60723 -0.000195531 5.40493 0 9 0ZM9 4.34082C6.42675 4.34082 4.34094 6.42678 4.34082 9C4.34082 11.5733 6.42668 13.6592 9 13.6592C11.5732 13.6591 13.6592 11.5733 13.6592 9C13.6591 6.42684 11.5732 4.34091 9 4.34082ZM9 5.91699C10.7025 5.91708 12.0829 7.29746 12.083 9C12.083 10.7026 10.7026 12.0829 9 12.083C7.2973 12.083 5.91699 10.7027 5.91699 9C5.91711 7.29741 7.29738 5.91699 9 5.91699ZM13.8438 3.01172C13.2392 3.01172 12.7482 3.50192 12.748 4.10645C12.748 4.7111 13.2391 5.20117 13.8438 5.20117C14.4482 5.20092 14.9385 4.71094 14.9385 4.10645C14.9383 3.50208 14.4481 3.01198 13.8438 3.01172Z" fill="#D3B06D"/>
                  </svg>
                </a>
                
                <a 
                  href="https://www.linkedin.com/company/bemkm-ugm-2025" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-black hover:text-gray-700 bg-black bg-opacity-10 p-2 rounded-md"
                >
                  <span className="sr-only">LinkedIn</span>
                  <svg className="h-6 w-6 text-gold-1" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                  </svg>
                </a>
                
                <a 
                  href="https://x.com/bemkm_ugm" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-black hover:text-gray-700 bg-black bg-opacity-10 p-2 rounded-md"
                >
                  <span className="sr-only">Twitter</span>
                  <svg className="h-6 w-6 text-gold-1" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </a>
                
                <a 
                  href="https://www.youtube.com/channel/UCWbDgm6gOURtpcx_4GqdjQA" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-black hover:text-gray-700 bg-black bg-opacity-10 p-2 rounded-md"
                >
                  <span className="sr-only">YouTube</span>
                  <svg className="h-6 w-6 text-gold-1" fill="currentColor" viewBox="0 0 24 24">
                    <path fillRule="evenodd" d="M19.812 5.418c.861.23 1.538.907 1.768 1.768C21.998 8.746 22 12 22 12s0 3.255-.418 4.814a2.504 2.504 0 0 1-1.768 1.768c-1.56.419-7.814.419-7.814.419s-6.255 0-7.814-.419a2.505 2.505 0 0 1-1.768-1.768C2 15.255 2 12 2 12s0-3.255.417-4.814a2.507 2.507 0 0 1 1.768-1.768C5.744 5 11.998 5 11.998 5s6.255 0 7.814.418ZM15.194 12 10 15V9l5.194 3Z" clipRule="evenodd" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Desktop Layout */}
        <div className="hidden md:flex md:flex-row md:items-start md:justify-between gap-8">
          <div className="flex flex-col max-w-xs">
            <div className="flex items-center">
              <img src={bemkm25Logo} alt="BEM KM UGM 2025 Logo" className="h-24 w-auto" />
            </div>
            <p className="mt-4 text-start">All Rights Reserved</p>
          </div>
          
          <div className="max-w-md text-md text-center md:text-start">
            <a href="https://maps.app.goo.gl/LboXATMvaFSduoRC6" className="hover:text-[#443924]" target="_blank" rel="noopener noreferrer">
                Blok C8, Jl. Yacaranda, Blimbing Sari, Caturtungal,<br/>
                Kec. Depok, Kabupaten Sleman,<br/>
                Daerah Istimewa Yogyakarta 55281
            </a>
          </div>
          
          <div className="flex flex-col items-start">
            <h3 className="text-xl font-bold mb-4 text-start">Connect with us</h3>
            <div className="flex space-x-3">
              {/* Desktop social icons - same as mobile */}
              <a 
                href="mailto:bemkm@mail.ugm.ac.id" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-black hover:text-gray-700 bg-black bg-opacity-10 p-2 rounded-md"
              >
                <span className="sr-only">Email</span>
                <svg className="h-6 w-6 text-gold-1" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20,4H4C2.895,4,2,4.895,2,6v12c0,1.105,0.895,2,2,2h16c1.105,0,2-0.895,2-2V6C22,4.895,21.105,4,20,4z M20,8.236l-8,4.882 L4,8.236V6h16V8.236z" />
                </svg>
              </a>
              
              <a 
                href="https://wa.me/6285800567406" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-black hover:text-gray-700 bg-black bg-opacity-10 p-2 rounded-md"
              >
                <span className="sr-only">WhatsApp</span>
                <svg className="h-6 w-6 text-gold-1" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
              </a>
              
              <a 
                href="https://www.instagram.com/bemkm_ugm/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-black hover:text-gray-700 bg-black bg-opacity-10 p-2 rounded-md"
              >
                <span className="sr-only">Instagram</span>
                <svg className="h-6 w-6 text-gold-1" fill="currentColor" viewBox="0 0 50 50">
                    <path d="M 16 3 C 8.83 3 3 8.83 3 16 L 3 34 C 3 41.17 8.83 47 16 47 L 34 47 C 41.17 47 47 41.17 47 34 L 47 16 C 47 8.83 41.17 3 34 3 L 16 3 z M 37 11 C 38.1 11 39 11.9 39 13 C 39 14.1 38.1 15 37 15 C 35.9 15 35 14.1 35 13 C 35 11.9 35.9 11 37 11 z M 25 14 C 31.07 14 36 18.93 36 25 C 36 31.07 31.07 36 25 36 C 18.93 36 14 31.07 14 25 C 14 18.93 18.93 14 25 14 z M 25 16 C 20.04 16 16 20.04 16 25 C 16 29.96 20.04 34 25 34 C 29.96 34 34 29.96 34 25 C 34 20.04 29.96 16 25 16 z"></path>
                </svg>
              </a>
              
              <a 
                href="https://www.linkedin.com/company/bemkm-ugm-2025" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-black hover:text-gray-700 bg-black bg-opacity-10 p-2 rounded-md"
              >
                <span className="sr-only">LinkedIn</span>
                <svg className="h-6 w-6 text-gold-1" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </a>
              
              <a 
                href="https://x.com/bemkm_ugm" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-black hover:text-gray-700 bg-black bg-opacity-10 p-2 rounded-md"
              >
                <span className="sr-only">Twitter</span>
                <svg className="h-6 w-6 text-gold-1" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              
              <a 
                href="https://www.youtube.com/channel/UCWbDgm6gOURtpcx_4GqdjQA" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-black hover:text-gray-700 bg-black bg-opacity-10 p-2 rounded-md"
              >
                <span className="sr-only">YouTube</span>
                <svg className="h-6 w-6 text-gold-1" fill="currentColor" viewBox="0 0 24 24">
                  <path fillRule="evenodd" d="M19.812 5.418c.861.23 1.538.907 1.768 1.768C21.998 8.746 22 12 22 12s0 3.255-.418 4.814a2.504 2.504 0 0 1-1.768 1.768c-1.56.419-7.814.419-7.814.419s-6.255 0-7.814-.419a2.505 2.505 0 0 1-1.768-1.768C2 15.255 2 12 2 12s0-3.255.417-4.814a2.507 2.507 0 0 1 1.768-1.768C5.744 5 11.998 5 11.998 5s6.255 0 7.814.418ZM15.194 12 10 15V9l5.194 3Z" clipRule="evenodd" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;