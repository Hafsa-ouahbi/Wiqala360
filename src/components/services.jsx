import { HiOutlineChartBar } from "react-icons/hi2";
import { HiOutlineDevicePhoneMobile } from "react-icons/hi2";
import { TbTargetArrow } from "react-icons/tb";
import { HiOutlineRocketLaunch } from "react-icons/hi2";
import { VscSymbolColor } from "react-icons/vsc";
import { IoVideocamOutline } from "react-icons/io5";
import { FiServer } from "react-icons/fi";
import { IoSettingsOutline } from "react-icons/io5";
function ServicesCards() {
    return (
        
        <section className="px-6 py-14 ">
            {/* max-w + mx-auto = perfect centered layout */}
            <div className="max-w-7xl  mx-auto grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

                {/* card1 */}
                <div className="bg-white group rounded-2xl p-6 shadow-[0_4px_20px_rgba(0,0,0,0.06)] transition-all duration-300 ease-out hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(20,20,21,0.12)]">
                    <div className="flex flex-col  gap-3 mb-4 group">
                        
                            <HiOutlineChartBar className="text-3xl text-hafsa inline-block transition-transform duration-300 group-hover:scale-110 " />

                    </div>
                    <h3 className="text-xl text-hafsa font-bold mb-2">Media Buying</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">
                        Maximisez votre ROI publicitaire avec nos stratégies d'achat média optimisées.
                        Approche data-driven pour des résultats exceptionnels.
                    </p>
                </div>

                {/* card2 */}
                <div className="bg-white group rounded-2xl p-6  shadow-[0_4px_20px_rgba(0,0,0,0.06)] transition-all duration-300 ease-out hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(20,20,21,0.12)]">
                    <div className="flex flex-col  gap-3 mb-4 group">
                        <HiOutlineDevicePhoneMobile className="text-3xl text-hafsa inline-block transition-transform duration-300 group-hover:scale-110 "  />
                    </div>
                    <h3 className="text-xl text-hafsa font-bold mb-2">Social Media Management</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">
                        Développez une présence sociale impactante et engageante avec création
                        de contenu et community management.
                    </p>
                </div>

                {/* card3 */}
                <div className="bg-white group rounded-2xl p-6 shadow-[0_4px_20px_rgba(0,0,0,0.06)] transition-all duration-300 ease-out hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(20,20,21,0.12)]">
                    <div className="flex items-center gap-3 mb-4">
                        <TbTargetArrow className="text-3xl text-hafsa inline-block transition-transform duration-300 group-hover:scale-110 "  />
                    </div>
                    <h3 className="text-xl text-hafsa font-bold mb-2">Stratégies Marketing</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">
                        Plans marketing sur mesure alignés avec vos objectifs business et une
                        feuille de route claire.
                    </p>
                </div>

                {/* card4 */}
                <div className="bg-white group rounded-2xl p-6 shadow-[0_4px_20px_rgba(0,0,0,0.06)] transition-all duration-300 ease-out hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(20,20,21,0.12)]">
                    <div className="flex items-center gap-3 mb-4">
                        <HiOutlineRocketLaunch className="text-3xl text-hafsa inline-block transition-transform duration-300 group-hover:scale-110 "  />
                    </div>
                    <h3 className="text-xl text-hafsa font-bold mb-2">Product Testing & Scaling</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">
                        Validez et scalez vos produits avec des méthodologies de testing et
                        stratégies de croissance accélérée.
                    </p>
                </div>

                {/* card5 */}
                <div className="bg-white group rounded-2xl p-6 shadow-[0_4px_20px_rgba(0,0,0,0.06)] transition-all duration-300 ease-out hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(20,20,21,0.12)]">
                    <div className="flex items-center gap-3 mb-4">
                        <VscSymbolColor className="text-3xl text-hafsa inline-block transition-transform duration-300 group-hover:scale-110 "  />
                    </div>
                    <h3 className="text-xl text-hafsa font-bold mb-2">Pack Branding</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">
                        Construisez une identité de marque forte avec logo, charte graphique
                        et guidelines complètes.
                    </p>
                </div>

                {/* card6 */}
                <div className="bg-white group rounded-2xl p-6 shadow-[0_4px_20px_rgba(0,0,0,0.06)] transition-all duration-300 ease-out hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(20,20,21,0.12)]">
                    <div className="flex items-center gap-3 mb-4">
                       <IoVideocamOutline className="text-3xl text-hafsa inline-block transition-transform duration-300 group-hover:scale-110 "  />
                    </div>
                    <h3 className="text-xl text-hafsa font-bold mb-2">Media & Content Creation</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">
                        Production de contenu visuel et audiovisuel professionnel pour captiver
                        votre audience.
                    </p>
                </div>

                {/* card7 */}
                <div className="bg-white group rounded-2xl p-6 shadow-[0_4px_20px_rgba(0,0,0,0.06)] transition-all duration-300 ease-out hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(20,20,21,0.12)]">
                    <div className="flex items-center gap-3 mb-4">
                        <FiServer className="text-3xl text-hafsa inline-block transition-transform duration-300 group-hover:scale-110 "  />
                    </div>
                    <h3 className="text-xl text-hafsa font-bold mb-2">Backup Structures</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">
                        Sécurisez vos données avec des infrastructures robustes et des plans
                        de récupération fiables.
                    </p>
                </div>

                {/* card8*/}
                <div className="bg-white group rounded-2xl p-6 shadow-[0_4px_20px_rgba(0,0,0,0.06)] transition-all duration-300 ease-out hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(20,20,21,0.12)]">
                    <div className="flex items-center gap-3 mb-4">
                        <IoSettingsOutline className="text-3xl text-hafsa inline-block transition-transform duration-300 group-hover:scale-110 "  />
                    </div>
                    <h3 className="text-xl text-hafsa font-bold mb-2">Business Automation - CRM</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">
                        Automatisez vos processus avec des solutions CRM et des workflows
                        intelligents.
                    </p>
                </div>

            </div>
        </section>
    );
}

export default ServicesCards;
