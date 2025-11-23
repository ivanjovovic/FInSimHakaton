import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Layout } from '../components/Layout';
import storybookVideo from './video.mp4';
import { 
  FileText, 
  CreditCard, 
  UserCheck, 
  CheckCircle, 
  Download,
  ArrowRight,
  Printer,
  Share2,
  Clock,
  AlertCircle,
  TrendingUp,
  ChevronLeft,
  Lightbulb,
  ListChecks,
  Sparkles,
  Info
} from 'lucide-react';
import html2canvas from 'html2canvas';

export function StepsPage() {
  const navigate = useNavigate();
  const reminderRef = useRef(null);
  const [isExporting, setIsExporting] = useState(false);

  const steps = [
    {
      number: 1,
      title: 'Pripremi potrebne dokumente',
      description: 'Sakupi svu potrebnu dokumentaciju prije odlaska u banku.',
      icon: FileText,
      color: 'from-blue-500 to-cyan-500',
      iconBg: 'linear-gradient(135deg, var(--color-primary-100), var(--color-primary-200))',
      iconColor: 'var(--color-primary-600)',
      glowColor: 'rgba(59, 130, 246, 0.3)',
      details: [
        'Lična karta ili pasoš',
        'Rješenje o naknadi (invalidnina, materijalno obezbjeđenje, itd.)',
        'Dokaz o adresi stanovanja (račun za struju ili vodu)',
        'JMBG (Jedinstveni matični broj građana)'
      ],
      tips: [
        'Napravi kopije svih dokumenata za svoju evidenciju',
        'Provjeri da su dokumenti važeći i nije im istekao rok'
      ]
    },
    {
      number: 2,
      title: 'Idi u banku i zatraži osnovni platni račun',
      description: 'Posjeti šalter banke i jasno reci šta ti treba.',
      icon: CreditCard,
      color: 'from-purple-500 to-pink-500',
      iconBg: 'linear-gradient(135deg, var(--color-secondary-100), var(--color-secondary-200))',
      iconColor: 'var(--color-secondary-600)',
      glowColor: 'rgba(168, 85, 247, 0.3)',
      details: [
        'Pitaj za "osnovni platni račun" - to je najjeftinija opcija',
        'Objasni da primaš socijalnu naknadu ili invalidninu',
        'Pitaj o svim troškovima - nema skrivenih naknada',
        'Zatraži da ti objasne svaku stavku u ugovoru'
      ],
      tips: [
        'Ne potpisuj ništa ako ne razumiješ',
        'Možeš povesti nekoga sa sobom za podršku',
        'Zatraži pisani pregled svih troškova'
      ]
    },
    {
      number: 3,
      title: 'Potpiši ugovor i aktiviraj račun',
      description: 'Nakon što razumiješ sve uslove, potpiši ugovor.',
      icon: UserCheck,
      color: 'from-green-500 to-emerald-500',
      iconBg: 'linear-gradient(135deg, var(--color-accent-100), var(--color-accent-200))',
      iconColor: 'var(--color-accent-600)',
      glowColor: 'rgba(34, 197, 94, 0.3)',
      details: [
        'Pročitaj cijeli ugovor prije potpisivanja',
        'Zatraži kopiju ugovora za sebe',
        'Dobiješ broj računa (IBAN)',
        'Postavi PIN kod za karticu (ako dobijaš karticu)'
      ],
      tips: [
        'Zapamti ili zapiši svoj PIN negdje sigurno',
        'Nikada ne dijeli PIN ni sa kim - ni sa bankarom!',
        'Zadrži svu dokumentaciju na sigurnom mjestu'
      ]
    },
    {
      number: 4,
      title: 'Dostavi broj računa instituciji',
      description: 'Obavijesti instituciju koja ti isplaćuje naknadu o novom računu.',
      icon: CheckCircle,
      color: 'from-orange-500 to-amber-500',
      iconBg: 'linear-gradient(135deg, var(--color-warning-100), var(--color-warning-200))',
      iconColor: 'var(--color-warning-600)',
      glowColor: 'rgba(245, 158, 11, 0.3)',
      details: [
        'Idi u instituciju koja ti isplaćuje naknadu (Centar za socijalni rad, Fond PIO, itd.)',
        'Dostavi im broj svog računa (IBAN)',
        'Pitaj kada možeš očekivati prvu uplatu',
        'Zatraži potvrdu o prijemu dokumentacije'
      ],
      tips: [
        'Prvo plaćanje može potrajati, budi strpljiv',
        'Redovno provjeri stanje računa',
        'Čuvaj sve potvrde o obrađenim zahtjevima'
      ]
    }
  ];

  const exportReminder = async () => {
    if (!reminderRef.current) return;
    
    setIsExporting(true);
    try {
      const canvas = await html2canvas(reminderRef.current, {
        backgroundColor: '#ffffff',
        scale: 2,
        logging: false,
      });
      
      const link = document.createElement('a');
      link.download = 'finsim-koraci-podsjetnik.png';
      link.href = canvas.toDataURL();
      link.click();
    } catch (error) {
      console.error('Error exporting:', error);
      alert('Greška pri exportu. Pokušaj ponovo.');
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <Layout>
      {/* Decorative Background Blobs */}
      <div className="decorative-blob blob-accent animate-float" style={{ 
        width: '380px', 
        height: '380px', 
        top: '80px', 
        right: '-110px' 
      }} />
      <div className="decorative-blob blob-secondary animate-float" style={{ 
        width: '320px', 
        height: '320px', 
        bottom: '120px', 
        left: '-90px',
        animationDelay: '1.5s'
      }} />

      <div className="container container-narrow" style={{ minHeight: 'calc(100vh - 200px)' }}>
        {/* Header Section */}
        <div className="text-center animate-fade-in-down" style={{ marginBottom: 'var(--spacing-12)' }}>
          {/* Step Badge */}
          <div className="hero-badge animate-scale-in" style={{ marginBottom: 'var(--spacing-6)' }}>
            <TrendingUp className="icon" style={{ width: '1.25rem', height: '1.25rem', color: 'var(--color-accent-600)' }} />
            <span>Korak 1 od 4</span>
          </div>

          {/* Title */}
          <h1 className="animate-fade-in-up" style={{ 
            animationDelay: '0.1s',
            marginBottom: 'var(--spacing-6)'
          }}>
            Koraci za otvaranje računa u banci
          </h1>

          {/* Subtitle */}
          <p className="animate-fade-in-up" style={{ 
            fontSize: '1.25rem',
            color: 'var(--color-gray-600)',
            maxWidth: '900px',
            margin: '0 auto',
            lineHeight: 1.7,
            animationDelay: '0.2s'
          }}>
            Slijedi ove jednostavne korake da bezbjedno otvoriš osnovni platni račun i počneš primati svoju naknadu.
          </p>
        </div>

        {/* Video Section */}
        <div 
          className="finsim-card animate-fade-in-up" 
          style={{ 
            marginBottom: 'var(--spacing-12)',
            padding: '0',
            overflow: 'hidden',
            border: '2px solid var(--color-accent-200)',
            animationDelay: '0.3s'
          }}
        >
          {/* Video Header */}
          <div style={{
            background: 'linear-gradient(135deg, var(--color-accent-500), var(--color-primary-500))',
            padding: 'var(--spacing-6)',
            position: 'relative',
            overflow: 'hidden'
          }}>
            <div style={{
              position: 'absolute',
              top: 0,
              right: 0,
              width: '200px',
              height: '200px',
              background: 'radial-gradient(circle, rgba(255,255,255,0.2) 0%, transparent 70%)',
              transform: 'translate(30%, -30%)'
            }} />
            
            <div className="flex items-center gap-4" style={{
              display: 'flex',
              alignItems: 'center',
              gap: 'var(--spacing-4)',
              position: 'relative',
              zIndex: 1
            }}>
              <div style={{
                width: '3.5rem',
                height: '3.5rem',
                background: 'rgba(255, 255, 255, 0.25)',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backdropFilter: 'blur(10px)',
                flexShrink: 0
              }}>
                <Lightbulb className="icon-xl" style={{ color: 'white' }} />
              </div>
              <div>
                <h3 style={{ 
                  color: 'white',
                  marginBottom: 'var(--spacing-2)',
                  fontSize: '1.5rem'
                }}>
                  Video vodič: Kako otvoriti račun?
                </h3>
                <p style={{ 
                  color: 'rgba(255, 255, 255, 0.9)',
                  fontSize: '1rem',
                  margin: 0
                }}>
                  Pogledaj detaljan video koji objašnjava sve korake
                </p>
              </div>
            </div>
          </div>

          {/* Video Player */}
          <div style={{ 
            position: 'relative',
            paddingBottom: '56.25%', // 16:9 aspect ratio
            height: 0,
            overflow: 'hidden',
            background: '#000'
          }}>
            <video
              controls
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                border: 'none',
                outline: 'none'
              }}
              src={storybookVideo}
              type="video/mp4"
            >
              Tvoj pretraživač ne podržava video prikaz.
            </video>
          </div>

          {/* Video Footer */}
          <div style={{
            padding: 'var(--spacing-6)',
            background: 'var(--color-gray-50)',
            borderTop: '1px solid var(--color-gray-200)'
          }}>
            <div className="flex items-center justify-between" style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 'var(--spacing-4)',
              flexWrap: 'wrap'
            }}>
              <div className="flex items-center gap-3" style={{
                display: 'flex',
                alignItems: 'center',
                gap: 'var(--spacing-3)'
              }}>
                <Info className="icon" style={{ color: 'var(--color-primary-600)' }} />
                <p style={{ 
                  margin: 0,
                  color: 'var(--color-gray-600)',
                  fontSize: '0.95rem'
                }}>
                  Trajanje: <strong>5 minuta</strong> • Nivo: Početni
                </p>
              </div>
              <div className="flex items-center gap-2" style={{
                display: 'flex',
                alignItems: 'center',
                gap: 'var(--spacing-2)'
              }}>
                <span style={{
                  padding: '0.4rem 0.8rem',
                  background: 'var(--color-accent-100)',
                  color: 'var(--color-accent-700)',
                  borderRadius: 'var(--radius-full)',
                  fontSize: '0.85rem',
                  fontWeight: 600
                }}>
                  🎓 Edukativni sadržaj
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Timeline Steps */}
        <div style={{ marginBottom: 'var(--spacing-12)' }}>
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                className="finsim-card animate-fade-in-up"
                style={{
                  marginBottom: 'var(--spacing-8)',
                  borderWidth: '2px',
                  position: 'relative',
                  animationDelay: `${0.3 + index * 0.1}s`
                }}
              >
                {/* Step Number Badge - Floating */}
                <div style={{
                  position: 'absolute',
                  top: '0.5rem',
                  right: 'var(--spacing-6)',
                  width: '2.5rem',
                  height: '2.5rem',
                  background: 'linear-gradient(135deg, var(--color-primary-500), var(--color-secondary-500))',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1.25rem',
                  fontWeight: 800,
                  color: 'white',
                  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
                  zIndex: 1
                }}>
                  {step.number}
                </div>

                {/* Card Header */}
                <div style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 'var(--spacing-6)',
                  marginBottom: 'var(--spacing-8)',
                  paddingTop: 'var(--spacing-4)',
                  flexWrap: 'wrap'
                }}>
                  {/* Icon Container */}
                  <div style={{
                    width: '5rem',
                    height: '5rem',
                    background: step.iconBg,
                    borderRadius: 'var(--radius-2xl)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    boxShadow: `0 4px 12px ${step.glowColor}`
                  }}>
                    <Icon className="icon-xl" style={{ color: step.iconColor }} />
                  </div>

                  {/* Title & Description */}
                  <div style={{ flex: 1, minWidth: '250px' }}>
                    <h2 style={{ 
                      marginBottom: 'var(--spacing-3)',
                      fontSize: '1.75rem',
                      color: 'var(--color-gray-900)'
                    }}>
                      {step.title}
                    </h2>
                    <p style={{ 
                      fontSize: '1.125rem',
                      color: 'var(--color-gray-600)',
                      lineHeight: 1.7,
                      margin: 0
                    }}>
                      {step.description}
                    </p>
                  </div>
                </div>

                {/* Details Section */}
                <div style={{ marginBottom: 'var(--spacing-8)' }}>
                  <div className="flex items-center gap-3" style={{ marginBottom: 'var(--spacing-5)' }}>
                    <div style={{
                      width: '2.5rem',
                      height: '2.5rem',
                      background: 'linear-gradient(135deg, var(--color-accent-100), var(--color-accent-200))',
                      borderRadius: 'var(--radius-lg)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      <ListChecks className="icon" style={{ color: 'var(--color-accent-600)' }} />
                    </div>
                    <h3 style={{ margin: 0, fontSize: '1.25rem' }}>
                      Šta treba da uradiš:
                    </h3>
                  </div>

                  <ul style={{ 
                    listStyle: 'none',
                    padding: 0,
                    margin: 0,
                    display: 'grid',
                    gap: 'var(--spacing-4)'
                  }}>
                    {step.details.map((detail, idx) => (
                      <li key={idx} className="flex items-start gap-4" style={{ 
                        fontSize: '1.125rem',
                        color: 'var(--color-gray-700)',
                        lineHeight: 1.7
                      }}>
                        <span style={{
                          color: step.iconColor,
                          fontSize: '1.25rem',
                          marginTop: '0.25rem',
                          fontWeight: 700,
                          flexShrink: 0
                        }}>
                          •
                        </span>
                        <span style={{ flex: 1 }}>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tips Section */}
                <div style={{
                  padding: 'var(--spacing-6)',
                  background: 'linear-gradient(135deg, var(--color-warning-50), var(--color-warning-100))',
                  border: '2px solid var(--color-warning-200)',
                  borderRadius: 'var(--radius-xl)'
                }}>
                  <div className="flex items-center gap-3" style={{ marginBottom: 'var(--spacing-4)' }}>
                    <div style={{
                      width: '2.5rem',
                      height: '2.5rem',
                      background: 'linear-gradient(135deg, var(--color-warning-200), var(--color-warning-300))',
                      borderRadius: 'var(--radius-lg)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      <Lightbulb className="icon" style={{ color: 'var(--color-warning-700)' }} />
                    </div>
                    <h4 style={{ 
                      margin: 0, 
                      fontSize: '1.125rem',
                      color: 'var(--color-warning-900)',
                      fontWeight: 600
                    }}>
                      Korisni savjeti:
                    </h4>
                  </div>

                  <ul style={{ 
                    listStyle: 'none',
                    padding: 0,
                    margin: 0,
                    display: 'grid',
                    gap: 'var(--spacing-3)'
                  }}>
                    {step.tips.map((tip, idx) => (
                      <li key={idx} className="flex items-start gap-3" style={{ 
                        fontSize: '1rem',
                        color: 'var(--color-warning-900)',
                        lineHeight: 1.7
                      }}>
                        <span style={{ 
                          color: 'var(--color-warning-700)',
                          fontSize: '0.875rem',
                          marginTop: '0.25rem',
                          fontWeight: 700
                        }}>▪</span>
                        <span style={{ flex: 1 }}>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>

        {/* Reminder Export Section */}
        <div 
          className="finsim-card glass-strong animate-fade-in-up"
          style={{
            background: 'linear-gradient(135deg, var(--color-primary-50), var(--color-secondary-50))',
            borderColor: 'var(--color-primary-200)',
            borderWidth: '2px',
            marginBottom: 'var(--spacing-12)',
            position: 'relative',
            overflow: 'hidden'
          }}
        >
          {/* Decorative Sparkles */}
          <div style={{
            position: 'absolute',
            top: 'var(--spacing-6)',
            right: 'var(--spacing-6)',
            opacity: 0.15
          }}>
            <Sparkles className="icon-xl" style={{ width: '6rem', height: '6rem', color: 'var(--color-primary-600)' }} />
          </div>

          {/* Header */}
          <div style={{ 
            marginBottom: 'var(--spacing-8)',
            position: 'relative',
            zIndex: 1,
            textAlign: 'center'
          }}>
            <div style={{ 
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 'var(--spacing-4)',
              marginBottom: 'var(--spacing-3)'
            }}>
              <div style={{
                width: '4rem',
                height: '4rem',
                background: 'linear-gradient(135deg, var(--color-primary-500), var(--color-primary-600))',
                borderRadius: 'var(--radius-xl)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 0 30px rgba(59, 130, 246, 0.4)'
              }}>
                <Download className="icon-xl" style={{ color: 'white' }} />
              </div>
              <div>
                <h2 style={{ marginBottom: 'var(--spacing-2)', fontSize: '1.75rem' }}>
                  Preuzmi podsjetnik
                </h2>
                <p style={{ 
                  fontSize: '1.125rem',
                  color: 'var(--color-gray-600)',
                  margin: 0
                }}>
                  Snimi korake kao sliku i ponesi ih sa sobom u banku
                </p>
              </div>
            </div>
          </div>

          {/* Reminder Preview */}
          <div 
            ref={reminderRef}
            style={{
              background: 'white',
              borderRadius: 'var(--radius-xl)',
              padding: 'var(--spacing-6)',
              marginBottom: 'var(--spacing-8)',
              boxShadow: 'var(--shadow-lg)',
              position: 'relative',
              zIndex: 1
            }}
          >
            {/* Preview Header */}
            <div style={{
              textAlign: 'center',
              paddingBottom: 'var(--spacing-4)',
              borderBottom: '2px solid var(--color-gray-200)',
              marginBottom: 'var(--spacing-4)'
            }}>
              <h2 style={{ 
                color: 'var(--color-primary-600)',
                marginBottom: 'var(--spacing-2)',
                fontSize: 'clamp(1.125rem, 3vw, 1.5rem)'
              }}>
                FinSim - Podsjetnik za banku
              </h2>
              <p style={{ 
                fontSize: 'clamp(0.875rem, 2vw, 1rem)',
                color: 'var(--color-gray-600)',
                margin: 0
              }}>
                Koraci za otvaranje osnovnog platnog računa
              </p>
            </div>

            {/* Steps Summary */}
            {steps.map((step) => {
              const Icon = step.icon;
              return (
                <div 
                  key={step.number}
                  style={{
                    display: 'flex',
                    gap: 'var(--spacing-3)',
                    paddingBottom: 'var(--spacing-4)',
                    borderBottom: step.number === steps.length ? 'none' : '1px solid var(--color-gray-200)',
                    marginBottom: step.number === steps.length ? 0 : 'var(--spacing-4)'
                  }}
                >
                  <div style={{
                    width: 'clamp(2.5rem, 8vw, 3rem)',
                    height: 'clamp(2.5rem, 8vw, 3rem)',
                    background: step.iconBg,
                    borderRadius: 'var(--radius-lg)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0
                  }}>
                    <Icon style={{ 
                      color: step.iconColor,
                      width: 'clamp(1.25rem, 4vw, 1.5rem)',
                      height: 'clamp(1.25rem, 4vw, 1.5rem)'
                    }} />
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ 
                      fontWeight: 600,
                      fontSize: 'clamp(0.875rem, 2.5vw, 1rem)',
                      marginBottom: 'var(--spacing-2)',
                      color: 'var(--color-gray-900)'
                    }}>
                      {step.number}. {step.title}
                    </div>
                    <ul style={{ 
                      listStyle: 'none',
                      padding: 0,
                      margin: 0,
                      display: 'grid',
                      gap: 'var(--spacing-1)'
                    }}>
                      {step.details.slice(0, 3).map((detail, idx) => (
                        <li key={idx} style={{ 
                          fontSize: 'clamp(0.75rem, 2vw, 0.875rem)',
                          color: 'var(--color-gray-600)',
                          lineHeight: 1.5
                        }}>
                          • {detail}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}

            {/* Footer */}
            <div style={{
              textAlign: 'center',
              paddingTop: 'var(--spacing-4)',
              borderTop: '2px solid var(--color-gray-200)',
              marginTop: 'var(--spacing-4)'
            }}>
              <p style={{ 
                fontSize: 'clamp(0.75rem, 2vw, 0.875rem)',
                color: 'var(--color-gray-500)',
                margin: 0
              }}>
                www.finsim.app • Alat za finansijsku edukaciju
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div 
            style={{ 
              display: 'flex',
              flexWrap: 'wrap',
              gap: 'var(--spacing-4)',
              justifyContent: 'center',
              marginBottom: 'var(--spacing-6)',
              position: 'relative',
              zIndex: 1
            }}
          >
            <button
              className="btn btn-primary btn-lg"
              onClick={exportReminder}
              disabled={isExporting}
              style={{
                opacity: isExporting ? 0.7 : 1,
                cursor: isExporting ? 'not-allowed' : 'pointer'
              }}
            >
              {isExporting ? (
                <>
                  <Clock className="icon animate-spin" style={{ 
                    width: '1.5rem', 
                    height: '1.5rem',
                    position: 'relative',
                    zIndex: 1
                  }} />
                  <span style={{ position: 'relative', zIndex: 1 }}>Pripremam...</span>
                </>
              ) : (
                <>
                  <Download className="icon" style={{ 
                    width: '1.5rem', 
                    height: '1.5rem',
                    position: 'relative',
                    zIndex: 1
                  }} />
                  <span style={{ position: 'relative', zIndex: 1 }}>Preuzmi kao sliku</span>
                </>
              )}
            </button>

            <button className="btn btn-outline btn-lg" onClick={exportReminder}>
              <Printer className="icon" style={{ width: '1.5rem', height: '1.5rem' }} />
              <span>Štampaj</span>
            </button>

            <button className="btn btn-outline btn-lg" onClick={exportReminder}>
              <Share2 className="icon" style={{ width: '1.5rem', height: '1.5rem' }} />
              <span>Podijeli</span>
            </button>
          </div>

          {/* Info Alert */}
          <div 
            className="banner banner-info"
            style={{ 
              background: 'white',
              position: 'relative',
              zIndex: 1
            }}
          >
            <Info className="icon-lg" style={{ 
              color: 'var(--color-primary-600)',
              flexShrink: 0
            }} />
            <p style={{ 
              fontSize: '1rem',
              color: 'var(--color-primary-800)',
              margin: 0,
              lineHeight: 1.7
            }}>
              Preuzmi sliku i sačuvaj je na telefonu. Tako ćeš imati sve informacije pri ruci kada budeš u banci.
            </p>
          </div>
        </div>

        {/* Navigation Buttons */}
        <div 
          className="flex justify-between animate-fade-in-up"
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            gap: 'var(--spacing-4)',
            paddingTop: 'var(--spacing-8)',
            flexWrap: 'wrap'
          }}
        >
          <button 
            className="btn btn-outline btn-lg"
            onClick={() => navigate('/prava')}
          >
            <ChevronLeft className="icon" style={{ width: '1.5rem', height: '1.5rem' }} />
            <span>Natrag na prava</span>
          </button>

          <button 
            className="btn btn-primary btn-lg"
            onClick={() => navigate('/profil')}
          >
            <span style={{ position: 'relative', zIndex: 1 }}>Idi na profil</span>
            <ArrowRight className="icon" style={{ 
              width: '1.5rem', 
              height: '1.5rem',
              position: 'relative',
              zIndex: 1
            }} />
          </button>
        </div>
      </div>
    </Layout>
  );
}