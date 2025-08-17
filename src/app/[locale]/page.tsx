import { Separator } from '@/components/ui/separator';

import { Grid, Header, Player, Search, Tags } from '@/components';
import { MainLayout } from '@/layouts';

const Page = () => {
  return (
    <div className="min-h-screen transition-colors">
      <Header />
      <MainLayout>
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 container">
            <Search />
          </div>
          <Tags />
          <Separator className="my-6" />
          <Grid />
        </div>
      </MainLayout>
      <Player />
    </div>
  );
};

export default Page;
