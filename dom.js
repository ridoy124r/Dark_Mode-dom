  // Mobile menu toggle
      const menuToggle = document.getElementById('menuToggle');
      const mobileMenu = document.getElementById('mobileMenu');

      menuToggle.addEventListener('click', () => {
        const isOpen = mobileMenu.classList.contains('translate-y-0');
        
        if (isOpen) {
          mobileMenu.classList.remove('translate-y-0', 'opacity-100', 'pointer-events-auto');
          mobileMenu.classList.add('-translate-y-full', 'opacity-0', 'pointer-events-none');
          menuToggle.setAttribute('aria-expanded', 'false');
        } else {
          mobileMenu.classList.remove('-translate-y-full', 'opacity-0', 'pointer-events-none');
          mobileMenu.classList.add('translate-y-0', 'opacity-100', 'pointer-events-auto');
          menuToggle.setAttribute('aria-expanded', 'true');
        }
      });

      // Close mobile menu when clicking a link
      const mobileLinks = mobileMenu.querySelectorAll('a');
      mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
          mobileMenu.classList.remove('translate-y-0', 'opacity-100', 'pointer-events-auto');
          mobileMenu.classList.add('-translate-y-full', 'opacity-0', 'pointer-events-none');
          menuToggle.setAttribute('aria-expanded', 'false');
        });
      });

      // Theme toggle functionality
      const themeToggleMobile = document.getElementById('themeToggleMobile');
      const themeToggleDesktop = document.getElementById('themeToggleDesktop');
      const themeIconMobile = document.getElementById('themeIconMobile');
      const themeIconDesktop = document.getElementById('themeIconDesktop');

      // Check for saved theme preference or default to 'light'
      const currentTheme = localStorage.getItem('theme') || 'light';
      if (currentTheme === 'dark') {
        document.documentElement.classList.add('dark');
        themeIconMobile.textContent = '☀️';
        themeIconDesktop.textContent = '☀️';
      }

      function toggleTheme() {
        document.documentElement.classList.toggle('dark');
        const isDark = document.documentElement.classList.contains('dark');
        const icon = isDark ? '☀️' : '🌙';
        themeIconMobile.textContent = icon;
        themeIconDesktop.textContent = icon;
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
      }

      themeToggleMobile.addEventListener('click', toggleTheme);
      themeToggleDesktop.addEventListener('click', toggleTheme);