'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import GlassFolder, { type ArtPreset, type FolderFile } from '../ui/glass-folder-cards';
import { useTheme } from '../ThemeProvider';
import { projects } from '../../data/content';

const ARTS: ArtPreset[] = ['aurora', 'ember', 'dusk', 'glacier', 'verdant'];

/* The folder fans out the first few real projects, newest first. */
const FILES: FolderFile[] = projects.slice(0, 4).map((project, index) => ({
  name: project.name,
  meta: project.tags?.slice(0, 2).join(' · ') || 'project',
  art: ARTS[index % ARTS.length],
}));

export default function CuteNavFolder() {
  const router = useRouter();
  const { theme } = useTheme();
  const [hovered, setHovered] = useState(false);
  const open = () => router.push('/projects');

  return (
    <span
      className="ct-nav-folder"
      title="projects"
      onClick={open}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
    >
      <GlassFolder
        label="projects"
        tone={theme === 'dark' ? 'dark' : 'light'}
        art="ember"
        seed={3}
        width={42}
        action="none"
        appear={false}
        open={hovered}
        files={FILES}
      />
    </span>
  );
}
