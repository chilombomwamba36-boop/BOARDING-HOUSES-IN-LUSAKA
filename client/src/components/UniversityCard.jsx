import { Link } from 'react-router-dom';
import { MapPin, School } from 'lucide-react';
import { Card, CardContent } from './ui/Card';

export function UniversityCard({ university }) {
    return (
        <Link to={`/listings?university=${university.id}`} className="block group transition-transform hover:-translate-y-1">
            <Card className="h-full border-transparent hover:border-primary/20 shadow-sm hover:shadow-md transition-all">
                <div className="aspect-video w-full bg-gray-100 relative overflow-hidden">
                    {university.image_url ? (
                        <img
                            src={university.image_url}
                            alt={university.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                    ) : (
                        <div className="w-full h-full flex items-center justify-center text-gray-300">
                            <School className="w-12 h-12" />
                        </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <CardContent className="p-5">
                    <h3 className="font-bold text-lg text-gray-900 group-hover:text-primary transition-colors">
                        {university.name}
                    </h3>
                    <div className="flex items-center gap-2 mt-2 text-gray-500 text-sm">
                        <MapPin className="w-4 h-4" />
                        <span>{university.location}</span>
                    </div>
                </CardContent>
            </Card>
        </Link>
    );
}
