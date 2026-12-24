import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { SwitcherHub } from './switcher/SwitcherHub';
import { V1Layout } from './variants/v1/V1Layout';
import { HomePage as V1HomePage } from './variants/v1/pages/HomePage';
import { AboutPage as V1AboutPage } from './variants/v1/pages/AboutPage';
import { AviationPage as V1AviationPage } from './variants/v1/pages/AviationPage';
import { ServicesPage as V1ServicesPage } from './variants/v1/pages/ServicesPage';
import { V2Layout } from './variants/v2/V2Layout';
import { HomePage as V2HomePage } from './variants/v2/pages/HomePage';
import { AboutPage as V2AboutPage } from './variants/v2/pages/AboutPage';
import { ServicesPage as V2ServicesPage } from './variants/v2/pages/ServicesPage';
import { AviationPage as V2AviationPage } from './variants/v2/pages/AviationPage';
import { BlogPage as V2BlogPage } from './variants/v2/pages/BlogPage';
import { BlogPostPage as V2BlogPostPage } from './variants/v2/pages/BlogPostPage';
import { ContactPage as V2ContactPage } from './variants/v2/pages/ContactPage';
import { V3Layout } from './variants/v3/V3Layout';
import { HomePage as V3HomePage } from './variants/v3/pages/HomePage';
import { AboutPage as V3AboutPage } from './variants/v3/pages/AboutPage';
import { ServicesPage as V3ServicesPage } from './variants/v3/pages/ServicesPage';
import { AviationPage as V3AviationPage } from './variants/v3/pages/AviationPage';
import { BlogPage as V3BlogPage } from './variants/v3/pages/BlogPage';
import { BlogPostPage as V3BlogPostPage } from './variants/v3/pages/BlogPostPage';
import { ContactPage as V3ContactPage } from './variants/v3/pages/ContactPage';
import { V4Layout } from './variants/v4/V4Layout';
import { HomePage as V4HomePage } from './variants/v4/pages/HomePage';
import { AboutPage as V4AboutPage } from './variants/v4/pages/AboutPage';
import { ServicesPage as V4ServicesPage } from './variants/v4/pages/ServicesPage';
import { AviationPage as V4AviationPage } from './variants/v4/pages/AviationPage';
import { BlogPage as V4BlogPage } from './variants/v4/pages/BlogPage';
import { BlogPostPage as V4BlogPostPage } from './variants/v4/pages/BlogPostPage';
import { ContactPage as V4ContactPage } from './variants/v4/pages/ContactPage';
import { V5Layout } from './variants/v5/V5Layout';
import { HomePage as V5HomePage } from './variants/v5/pages/HomePage';
import { AboutPage as V5AboutPage } from './variants/v5/pages/AboutPage';
import { ServicesPage as V5ServicesPage } from './variants/v5/pages/ServicesPage';
import { AviationPage as V5AviationPage } from './variants/v5/pages/AviationPage';
import { BlogPage as V5BlogPage } from './variants/v5/pages/BlogPage';
import { BlogPostPage as V5BlogPostPage } from './variants/v5/pages/BlogPostPage';
import { ContactPage as V5ContactPage } from './variants/v5/pages/ContactPage';
import { V6Layout } from './variants/v6/V6Layout';
import { HomePage as V6HomePage } from './variants/v6/pages/HomePage';
import { AboutPage as V6AboutPage } from './variants/v6/pages/AboutPage';
import { ServicesPage as V6ServicesPage } from './variants/v6/pages/ServicesPage';
import { AviationPage as V6AviationPage } from './variants/v6/pages/AviationPage';
import { SpecialtyPage as V6SpecialtyPage } from './variants/v6/pages/SpecialtyPage';
import { BlogPage as V6BlogPage } from './variants/v6/pages/BlogPage';
import { BlogPostPage as V6BlogPostPage } from './variants/v6/pages/BlogPostPage';
import { ContactPage as V6ContactPage } from './variants/v6/pages/ContactPage';

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Routes>
        <Route path="/" element={<SwitcherHub />} />

        <Route path="/v1" element={<V1Layout />}>
          <Route index element={<V1HomePage />} />
          <Route path="about" element={<V1AboutPage />} />
          <Route path="aviation-professionals" element={<V1AviationPage />} />
          <Route path="services" element={<V1ServicesPage />} />
          <Route path="*" element={<V1HomePage />} />
        </Route>

        <Route path="/v2" element={<V2Layout />}>
          <Route index element={<V2HomePage />} />
          <Route path="about" element={<V2AboutPage />} />
          <Route path="services" element={<V2ServicesPage />} />
          <Route path="aviation-professionals" element={<V2AviationPage />} />
          <Route path="blog" element={<V2BlogPage />} />
          <Route path="blog/:slug" element={<V2BlogPostPage />} />
          <Route path="contact" element={<V2ContactPage />} />
          <Route path="*" element={<V2HomePage />} />
        </Route>

        <Route path="/v3" element={<V3Layout />}>
          <Route index element={<V3HomePage />} />
          <Route path="about" element={<V3AboutPage />} />
          <Route path="services" element={<V3ServicesPage />} />
          <Route path="aviation-professionals" element={<V3AviationPage />} />
          <Route path="blog" element={<V3BlogPage />} />
          <Route path="blog/:slug" element={<V3BlogPostPage />} />
          <Route path="contact" element={<V3ContactPage />} />
          <Route path="*" element={<V3HomePage />} />
        </Route>

        <Route path="/v4" element={<V4Layout />}>
          <Route index element={<V4HomePage />} />
          <Route path="about" element={<V4AboutPage />} />
          <Route path="services" element={<V4ServicesPage />} />
          <Route path="aviation-professionals" element={<V4AviationPage />} />
          <Route path="blog" element={<V4BlogPage />} />
          <Route path="blog/:slug" element={<V4BlogPostPage />} />
          <Route path="contact" element={<V4ContactPage />} />
          <Route path="*" element={<V4HomePage />} />
        </Route>

        <Route path="/v5" element={<V5Layout />}>
          <Route index element={<V5HomePage />} />
          <Route path="about" element={<V5AboutPage />} />
          <Route path="services" element={<V5ServicesPage />} />
          <Route path="aviation-professionals" element={<V5AviationPage />} />
          <Route path="blog" element={<V5BlogPage />} />
          <Route path="blog/:slug" element={<V5BlogPostPage />} />
          <Route path="contact" element={<V5ContactPage />} />
          <Route path="*" element={<V5HomePage />} />
        </Route>

        <Route path="/v6" element={<V6Layout />}>
          <Route index element={<V6HomePage />} />
          <Route path="about" element={<V6AboutPage />} />
          <Route path="services" element={<V6ServicesPage />} />
          <Route path="aviation-professionals" element={<V6AviationPage />} />
          <Route
            path="imposter-syndrome-therapy"
            element={<V6SpecialtyPage specialtyId="imposter-syndrome" />}
          />
          <Route
            path="performers-and-creatives"
            element={<V6SpecialtyPage specialtyId="performers-creatives" />}
          />
          <Route
            path="adult-children-of-narcissistic-parents"
            element={<V6SpecialtyPage specialtyId="narcissistic-parents" />}
          />
          <Route path="blog" element={<V6BlogPage />} />
          <Route path="blog/:slug" element={<V6BlogPostPage />} />
          <Route path="contact" element={<V6ContactPage />} />
          <Route path="*" element={<V6HomePage />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
