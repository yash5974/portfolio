import { CloudUpload, ShoppingBag } from 'lucide-react';

interface ProjectVisualProps { variant: 'files' | 'commerce'; }
export function ProjectVisual({ variant }: ProjectVisualProps) {
  const isFiles = variant === 'files';
  return (
    <div className={`project-visual ${isFiles ? 'project-visual-files' : 'project-visual-commerce'}`} aria-hidden="true">
      <div className="visual-window"><div className="visual-window-bar"><i /><i /><i /></div><div className="visual-window-content"><div className="visual-icon">{isFiles ? <CloudUpload size={34} /> : <ShoppingBag size={34} />}</div><div className="visual-lines"><span /><span /><span /></div><div className="visual-squares"><i /><i /><i /></div></div></div>
    </div>
  );
}
