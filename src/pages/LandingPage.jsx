import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { 
  Wallet,
  Shield, 
  Calculator,
  Sparkles,
  ArrowRight,
  AlertCircle,
  TrendingUp,
  BookOpen,
  CheckCircle,
  Users,
  Lock
} from 'lucide-react';

export function LandingPage() {
  const navigate = useNavigate();
  const hasProfile = typeof window !== 'undefined' ? localStorage.getItem('selectedProfile') !== null : false;

  const handleNavigate = (path) => {
    // Ifffff trying to access locked pages without profile, redirect to profile
    if ((path === '/prava' || path === '/simulator') && !hasProfile) {
      navigate('/profil');
    } else {
      navigate(path);
    }
  };

  return (
    <Layout>
      {/* Decorative Background Blobs */}
      <div className="decorative-blob blob-primary animate-float" style={{ 
        width: '400px', 
        height: '400px', 
        top: '100px', 
        right: '-100px' 
      }} />
      <div className="decorative-blob blob-secondary animate-float" style={{ 
        width: '350px', 
        height: '350px', 
        bottom: '200px', 
        left: '-100px',
        animationDelay: '1s'
      }} />

      <div className="container container-narrow">
        {/* Warning Banner */}
        <div className="banner banner-warning animate-fade-in-down" 
             style={{ marginBottom: 'var(--spacing-8)' }} 
             role="alert">
          <AlertCircle className="icon" style={{ color: 'var(--color-warning-700)', flexShrink: 0 }} />
          <div>
            <p style={{ fontWeight: 600, marginBottom: 'var(--spacing-1)', fontSize: '1.125rem', color: 'var(--color-warning-900)' }}>
              Važno upozorenje
            </p>
            <p style={{ fontSize: '1rem', color: 'var(--color-warning-800)' }}>
              Ovo je samo edukativna vježba. Nikada ne unosite prave bankovne podatke ili lične informacije.
            </p>
          </div>
        </div>

        {/* Info Banner with Gradient */}
        <div className="banner banner-info glass-strong animate-fade-in-down" 
             style={{ 
               marginBottom: 'var(--spacing-12)', 
               background: 'linear-gradient(135deg, var(--color-primary-50), var(--color-secondary-50))',
               border: '2px solid var(--color-primary-200)',
               animationDelay: '0.1s'
             }}>
          <Sparkles className="icon animate-pulse" style={{ color: 'var(--color-primary-600)' }} />
          <div className="flex items-center gap-2">
            <p style={{ fontSize: '1.125rem', fontWeight: 600, color: 'var(--color-primary-900)' }}>
              Jednostavan vodič za tvoje finansije
            </p>
          </div>
        </div>

        {/* Hero Section */}
        <div className="hero">
          {/* Animated Badge */}
          <div className="hero-badge animate-scale-in">
            <TrendingUp className="icon" style={{ width: '1.25rem', height: '1.25rem', color: 'var(--color-primary-600)' }} />
            <span>Finansijska pismenost za sve</span>
          </div>

          {/* Main Title with Gradient */}
          <h1 className="hero-title animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            FinSim
          </h1>

          {/* Subtitle */}
          <p className="hero-subtitle animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
            Nauči kako najbolje koristiti svoju naknadu
          </p>

          {/* Description */}
          <p className="animate-fade-in-up" style={{ 
            fontSize: '1.25rem',
            color: 'var(--color-gray-600)',
            maxWidth: '800px',
            margin: '0 auto var(--spacing-12)',
            lineHeight: 1.7,
            animationDelay: '0.4s'
          }}>
            Simulacija sa velikim slovima, jasnim objašnjenjima i bez prave banke. 
            Naučite da upravljate svojim finansijama na siguran način.
          </p>

          {/* CTA Buttons */}
          <div 
            className="animate-fade-in-up" 
            style={{ 
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 'var(--spacing-6)',
              marginBottom: 'var(--spacing-16)',
              animationDelay: '0.5s',
              flexWrap: 'wrap',
              maxWidth: '700px',
              margin: '0 auto var(--spacing-16)'
            }}
          >
            <button 
              className="btn btn-primary btn-lg"
              onClick={() => handleNavigate('/koraci')}
              aria-label="Započni sa prvim korakom"
            >
              <span style={{ position: 'relative', zIndex: 1 }}>Započni odmah</span>
              <ArrowRight className="icon" style={{ width: '1.5rem', height: '1.5rem', position: 'relative', zIndex: 1 }} />
            </button>
            <button 
              className="btn btn-secondary btn-lg"
              onClick={() => handleNavigate('/profil')}
              aria-label="Pogledaj profile"
            >
              <Users className="icon" style={{ width: '1.5rem', height: '1.5rem' }} />
              <span>Odaberi profil</span>
            </button>
          </div>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid-features" style={{ marginBottom: 'var(--spacing-16)' }}>
          {/* Card 1 - Profil */}
          <div 
            className="feature-card animate-fade-in-up"
            style={{ animationDelay: '0.6s' }}
            onClick={() => handleNavigate('/profil')}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleNavigate('/profil');
              }
            }}
            tabIndex={0}
            role="button"
            aria-label="Upoznaj svoj profil: Ko si i šta primaš"
          >
            <div className="feature-card-icon" style={{ 
              background: 'linear-gradient(135deg, var(--color-primary-100), var(--color-primary-200))'
            }}>
              <Wallet className="icon-xl" style={{ color: 'var(--color-primary-600)' }} />
            </div>
            
            <h3 style={{ marginBottom: 'var(--spacing-4)', color: 'var(--color-gray-900)' }}>
              Upoznaj svoj profil
            </h3>
            
            <p style={{ 
              fontSize: '1.125rem', 
              color: 'var(--color-gray-600)', 
              marginBottom: 'var(--spacing-6)',
              lineHeight: 1.7
            }}>
              Ko si i šta primaš
            </p>

            <p style={{ 
              fontSize: '1rem', 
              color: 'var(--color-gray-500)', 
              marginBottom: 'var(--spacing-8)',
              lineHeight: 1.6
            }}>
              Odredi svoj profil korisnika (invalidnina, dječiji dodatak, stariji korisnik) 
              i saznaj koje su tvoje mjesečne primanja.
            </p>
            
            <div className="flex items-center justify-center gap-2" style={{ 
              color: 'var(--color-primary-600)',
              fontWeight: 600,
              fontSize: '1.125rem'
            }}>
              <span>Otvori</span>
              <ArrowRight className="icon" style={{ width: '1.25rem', height: '1.25rem' }} />
            </div>
          </div>

          {/* Card 2 - Prava */}
          <div 
            className="feature-card animate-fade-in-up"
            style={{ animationDelay: '0.7s' }}
            onClick={() => handleNavigate('/prava')}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleNavigate('/prava');
              }
            }}
            tabIndex={0}
            role="button"
            aria-label="Saznaj svoja prava: Šta banka smije i ne smije"
          >
            <div className="feature-card-icon" style={{ 
              background: 'linear-gradient(135deg, var(--color-secondary-100), var(--color-secondary-200))'
            }}>
              <Shield className="icon-xl" style={{ color: 'var(--color-secondary-600)' }} />
            </div>
            
            <h3 style={{ marginBottom: 'var(--spacing-4)', color: 'var(--color-gray-900)' }}>
              Saznaj svoja prava
            </h3>
            
            <p style={{ 
              fontSize: '1.125rem', 
              color: 'var(--color-gray-600)', 
              marginBottom: 'var(--spacing-6)',
              lineHeight: 1.7
            }}>
              Šta banka smije i ne smije
            </p>

            <p style={{ 
              fontSize: '1rem', 
              color: 'var(--color-gray-500)', 
              marginBottom: 'var(--spacing-8)',
              lineHeight: 1.6
            }}>
              Nauči koja prava imaš nad svojim platnim računom. Razumij šta banka 
              može i ne može da uradi bez tvoje dozvole.
            </p>
            
            <div className="flex items-center justify-center gap-2" style={{ 
              color: 'var(--color-secondary-600)',
              fontWeight: 600,
              fontSize: '1.125rem'
            }}>
              <span>Otvori</span>
              <ArrowRight className="icon" style={{ width: '1.25rem', height: '1.25rem' }} />
            </div>
          </div>

          {/* Card 3 - Simulator */}
          <div 
            className="feature-card animate-fade-in-up"
            style={{ animationDelay: '0.8s' }}
            onClick={() => handleNavigate('/simulator')}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleNavigate('/simulator');
              }
            }}
            tabIndex={0}
            role="button"
            aria-label="Probaj simulator: Vježbaj sa lažnim novcem"
          >
            <div className="feature-card-icon" style={{ 
              background: 'linear-gradient(135deg, var(--color-accent-100), var(--color-accent-200))'
            }}>
              <Calculator className="icon-xl" style={{ color: 'var(--color-accent-600)' }} />
            </div>
            
            <h3 style={{ marginBottom: 'var(--spacing-4)', color: 'var(--color-gray-900)' }}>
              Probaj simulator
            </h3>
            
            <p style={{ 
              fontSize: '1.125rem', 
              color: 'var(--color-gray-600)', 
              marginBottom: 'var(--spacing-6)',
              lineHeight: 1.7
            }}>
              Vježbaj sa lažnim novcem
            </p>

            <p style={{ 
              fontSize: '1rem', 
              color: 'var(--color-gray-500)', 
              marginBottom: 'var(--spacing-8)',
              lineHeight: 1.6
            }}>
              Simuliraj mjesečne troškove, planiraj budžet i nauči da upravljaš 
              svojim primanjima. Potpuno sigurna okolina za učenje.
            </p>
            
            <div className="flex items-center justify-center gap-2" style={{ 
              color: 'var(--color-accent-600)',
              fontWeight: 600,
              fontSize: '1.125rem'
            }}>
              <span>Otvori</span>
              <ArrowRight className="icon" style={{ width: '1.25rem', height: '1.25rem' }} />
            </div>
          </div>
        </div>

        {/* Additional Features List */}
        <div className="finsim-card animate-fade-in-up" 
             style={{ 
               marginBottom: 'var(--spacing-16)',
               animationDelay: '0.9s'
             }}>
          <div className="text-center" style={{ marginBottom: 'var(--spacing-10)' }}>
            <BookOpen className="icon-xl" style={{ 
              color: 'var(--color-primary-600)', 
              margin: '0 auto var(--spacing-6)',
              display: 'block'
            }} />
            <h2 style={{ marginBottom: 'var(--spacing-4)' }}>
              Zašto koristiti FinSim?
            </h2>
            <p style={{ fontSize: '1.125rem', color: 'var(--color-gray-600)', maxWidth: '700px', margin: '0 auto' }}>
              Edukativna platforma kreirana posebno za starije osobe i korisnike sa posebnim potrebama
            </p>
          </div>

          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: 'var(--spacing-8)'
          }}>
            {/* Feature 1 */}
            <div className="flex gap-4">
              <CheckCircle className="icon-lg" style={{ color: 'var(--color-accent-500)', flexShrink: 0 }} />
              <div>
                <h4 style={{ marginBottom: 'var(--spacing-2)', color: 'var(--color-gray-900)' }}>
                  Jednostavno i razumljivo
                </h4>
                <p style={{ fontSize: '1rem', color: 'var(--color-gray-600)', lineHeight: 1.7 }}>
                  Veliki fontovi, jasne ikone i intuitivna navigacija prilagođena svima
                </p>
              </div>
            </div>

            {/* Feature 2 */}
            <div className="flex gap-4">
              <CheckCircle className="icon-lg" style={{ color: 'var(--color-accent-500)', flexShrink: 0 }} />
              <div>
                <h4 style={{ marginBottom: 'var(--spacing-2)', color: 'var(--color-gray-900)' }}>
                  Potpuno besplatno
                </h4>
                <p style={{ fontSize: '1rem', color: 'var(--color-gray-600)', lineHeight: 1.7 }}>
                  Bez skrivenih troškova, registracije ili pretplate. Pristupi odmah.
                </p>
              </div>
            </div>

            {/* Feature 3 */}
            <div className="flex gap-4">
              <CheckCircle className="icon-lg" style={{ color: 'var(--color-accent-500)', flexShrink: 0 }} />
              <div>
                <h4 style={{ marginBottom: 'var(--spacing-2)', color: 'var(--color-gray-900)' }}>
                  Sigurna simulacija
                </h4>
                <p style={{ fontSize: '1rem', color: 'var(--color-gray-600)', lineHeight: 1.7 }}>
                  Nikakvi pravi podaci. Vježbaj bez straha i grešaka koliko god želiš.
                </p>
              </div>
            </div>

            {/* Feature 4 */}
            <div className="flex gap-4">
              <CheckCircle className="icon-lg" style={{ color: 'var(--color-accent-500)', flexShrink: 0 }} />
              <div>
                <h4 style={{ marginBottom: 'var(--spacing-2)', color: 'var(--color-gray-900)' }}>
                  Dostupno svima
                </h4>
                <p style={{ fontSize: '1rem', color: 'var(--color-gray-600)', lineHeight: 1.7 }}>
                  Prilagođeno za starije osobe i osobe sa posebnim potrebama.
                </p>
              </div>
            </div>

            {/* Feature 5 */}
            <div className="flex gap-4">
              <CheckCircle className="icon-lg" style={{ color: 'var(--color-accent-500)', flexShrink: 0 }} />
              <div>
                <h4 style={{ marginBottom: 'var(--spacing-2)', color: 'var(--color-gray-900)' }}>
                  Praktično učenje
                </h4>
                <p style={{ fontSize: '1rem', color: 'var(--color-gray-600)', lineHeight: 1.7 }}>
                  Uči kroz interaktivne primjere i simulacije stvarnih situacija.
                </p>
              </div>
            </div>

            {/* Feature 6 */}
            <div className="flex gap-4">
              <CheckCircle className="icon-lg" style={{ color: 'var(--color-accent-500)', flexShrink: 0 }} />
              <div>
                <h4 style={{ marginBottom: 'var(--spacing-2)', color: 'var(--color-gray-900)' }}>
                  Mobilno prilagođeno
                </h4>
                <p style={{ fontSize: '1rem', color: 'var(--color-gray-600)', lineHeight: 1.7 }}>
                  Radi na svim uređajima - telefon, tablet ili računar.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom CTA Section */}
        <div className="glass-strong animate-fade-in-up" 
             style={{ 
               padding: 'var(--spacing-12)',
               borderRadius: 'var(--radius-2xl)',
               textAlign: 'center',
               marginBottom: 'var(--spacing-16)',
               border: '2px solid var(--color-gray-200)',
               animationDelay: '1s'
             }}>
          <h2 style={{ marginBottom: 'var(--spacing-6)' }}>
            Spreman za početak?
          </h2>
          <p style={{ 
            fontSize: '1.25rem', 
            color: 'var(--color-gray-600)', 
            marginBottom: 'var(--spacing-8)',
            maxWidth: '600px',
            margin: '0 auto var(--spacing-8)'
          }}>
            Započni svoju finansijsku edukaciju već danas. Potpuno besplatno i bez obaveza.
          </p>
          <button 
            className="btn btn-primary btn-lg"
            onClick={() => handleNavigate('/koraci')}
          >
            <span style={{ position: 'relative', zIndex: 1 }}>Započni učenje</span>
            <ArrowRight className="icon" style={{ width: '1.5rem', height: '1.5rem', position: 'relative', zIndex: 1 }} />
          </button>
        </div>

        {/* Footer Info */}
        <div className="text-center animate-fade-in-up" 
             style={{ 
               paddingTop: 'var(--spacing-12)',
               paddingBottom: 'var(--spacing-8)',
               borderTop: '2px solid var(--color-gray-200)',
               animationDelay: '1.1s'
             }}
             role="contentinfo">
          <p style={{ 
            fontSize: '1.125rem', 
            color: 'var(--color-gray-500)', 
            fontWeight: 500,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 'var(--spacing-4)',
            flexWrap: 'wrap'
          }}>
            <span className="flex items-center gap-2">
              <CheckCircle className="icon" style={{ color: 'var(--color-accent-500)' }} />
              Besplatno
            </span>
            <span style={{ color: 'var(--color-gray-300)' }}>•</span>
            <span className="flex items-center gap-2">
              <CheckCircle className="icon" style={{ color: 'var(--color-accent-500)' }} />
              Bez unosa pravih podataka
            </span>
            <span style={{ color: 'var(--color-gray-300)' }}>•</span>
            <span className="flex items-center gap-2">
              <CheckCircle className="icon" style={{ color: 'var(--color-accent-500)' }} />
              Prilagođeno starijim osobama
            </span>
          </p>
        </div>
      </div>
    </Layout>
  );
}