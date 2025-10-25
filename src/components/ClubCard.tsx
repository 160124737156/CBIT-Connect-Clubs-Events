import { Link } from 'react-router-dom';
import { Club } from '@/contexts/AppContext';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

interface ClubCardProps {
  club: Club;
}

const ClubCard = ({ club }: ClubCardProps) => {
  return (
    <Card className="group relative overflow-hidden bg-card hover:shadow-club transition-all duration-300 hover:-translate-y-2">
      <div className="p-6 flex flex-col items-center text-center space-y-4">
        <Link to={`/club/${club.id}`} className="block">
          <div className="w-24 h-24 rounded-full bg-gradient-hero flex items-center justify-center text-5xl shadow-md group-hover:scale-110 transition-transform duration-300 cursor-pointer">
            {club.logo}
          </div>
        </Link>
        
        <div className="space-y-2">
          <h3 className="font-bold text-xl text-foreground group-hover:text-primary transition-colors">
            {club.name}
          </h3>
          <p className="text-sm text-muted-foreground line-clamp-2 min-h-[2.5rem]">
            {club.description}
          </p>
        </div>

        <Link to={`/club/${club.id}`} className="w-full">
          <Button className="w-full bg-primary hover:bg-primary-dark transition-colors">
            Learn More
          </Button>
        </Link>
      </div>
    </Card>
  );
};

export default ClubCard;
