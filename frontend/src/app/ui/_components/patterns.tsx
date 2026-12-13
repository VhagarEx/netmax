import { useState } from "react";
import { toast } from "sonner";
import { ChevronDown, Info, CircleAlert } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
} from "@/components/ui/pagination";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbLink,
  BreadcrumbSeparator,
  BreadcrumbPage,
} from "@/components/ui/breadcrumb";
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogTitle,
  DialogDescription,
  DialogClose,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogTrigger,
  AlertDialogContent,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogAction,
  AlertDialogCancel,
} from "@/components/ui/alert-dialog";
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "@/components/ui/popover";
import {
  Collapsible,
  CollapsibleTrigger,
  CollapsibleContent,
} from "@/components/ui/collapsible";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import { Progress } from "@/components/ui/progress";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";
import { Skeleton } from "@/components/ui/skeleton";
import { Empty, EmptyTitle, EmptyDescription } from "@/components/ui/empty";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { movies } from "./movies";
import { Artwork } from "@/features/catalog/media";

export function Patterns() {
  const [sort, setSort] = useState("По году");
  const [page, setPage] = useState(1);
  const [progress, setProgress] = useState(42);
  const sorted = [...movies].sort((a, b) =>
    sort === "По названию"
      ? a.name.localeCompare(b.name, "ru")
      : b.year - a.year,
  );
  return (
    <>
      <section className="sample space-y-6" id="navigation">
        <SectionHeading>Навигация</SectionHeading>
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="#hero">Витрина</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href="#cards">Карточки</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>{sorted[page - 1].name}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        <div className="row justify-between">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="secondary">
                {sort}
                <ChevronDown />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuRadioGroup value={sort} onValueChange={setSort}>
                {["По году", "По названию"].map((o) => (
                  <DropdownMenuRadioItem key={o} value={o}>
                    {o}
                  </DropdownMenuRadioItem>
                ))}
              </DropdownMenuRadioGroup>
            </DropdownMenuContent>
          </DropdownMenu>
          <Pagination className="mx-0 w-auto">
            <PaginationContent>
              {sorted.map((m, i) => (
                <PaginationItem key={m.id}>
                  <PaginationLink
                    href="#navigation"
                    isActive={page === i + 1}
                    onClick={(e) => {
                      e.preventDefault();
                      setPage(i + 1);
                    }}
                  >
                    {i + 1}
                  </PaginationLink>
                </PaginationItem>
              ))}
            </PaginationContent>
          </Pagination>
        </div>
        <Tabs defaultValue="synopsis">
          <TabsList>
            <TabsTrigger value="synopsis">Описание</TabsTrigger>
            <TabsTrigger value="details">О фильме</TabsTrigger>
          </TabsList>
          <TabsContent className="max-w-[64ch] pt-2" value="synopsis">
            {sorted[page - 1].synopsis}
          </TabsContent>
          <TabsContent className="pt-2" value="details">
            {sorted[page - 1].year} · {sorted[page - 1].genre} ·{" "}
            {sorted[page - 1].minutes} мин
          </TabsContent>
        </Tabs>
      </section>
      <section className="sample space-y-5" id="overlays">
        <SectionHeading>Окна и панели</SectionHeading>
        <div className="row">
          <Dialog>
            <DialogTrigger asChild>
              <Button>Диалог</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogTitle>Режим предпросмотра</DialogTitle>
              <DialogDescription>
                Изменения в избранном действуют до перезагрузки страницы.
              </DialogDescription>
              <DialogClose asChild>
                <Button>Понятно</Button>
              </DialogClose>
            </DialogContent>
          </Dialog>
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="secondary">Боковая панель</Button>
            </SheetTrigger>
            <SheetContent>
              <SheetHeader>
                <SheetTitle>В подборке</SheetTitle>
                <SheetDescription>Шесть фильмов для витрины</SheetDescription>
              </SheetHeader>
              <div className="grid gap-3 overflow-y-auto p-4">
                {movies.map((m) => (
                  <div key={m.id} className="flex items-center gap-3 text-sm">
                    <div className="relative aspect-[2/3] w-14 shrink-0 overflow-hidden rounded-md">
                      <Artwork src={m.posterPath} sizes="56px" />
                    </div>
                    {m.name}
                  </div>
                ))}
              </div>
            </SheetContent>
          </Sheet>
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline">Подсказка</Button>
            </PopoverTrigger>
            <PopoverContent className="text-sm" sideOffset={8}>
              Нажмите Ctrl + K, чтобы быстро найти компонент.
            </PopoverContent>
          </Popover>
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="outline">Подтверждение</Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogTitle>Сбросить прогресс?</AlertDialogTitle>
              <AlertDialogDescription>
                Индикатор в блоке «Состояния» вернётся к нулю.
              </AlertDialogDescription>
              <AlertDialogFooter>
                <AlertDialogCancel>Отмена</AlertDialogCancel>
                <AlertDialogAction
                  onClick={() => {
                    setProgress(0);
                    toast("Прогресс сброшен");
                  }}
                >
                  Сбросить
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
        <Accordion type="single" collapsible>
          <AccordionItem value="search">
            <AccordionTrigger>Как найти фильм?</AccordionTrigger>
            <AccordionContent>
              В разделе «Поиск и фильтры» введите часть названия или выберите
              жанр.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="saved">
            <AccordionTrigger>Где посмотреть избранное?</AccordionTrigger>
            <AccordionContent>
              Нажмите «В избранное» в витрине, затем откройте «Избранное» в
              поиске.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
        <Collapsible>
          <CollapsibleTrigger asChild>
            <Button variant="ghost">
              Источники данных
              <ChevronDown />
            </Button>
          </CollapsibleTrigger>
          <CollapsibleContent className="hint pt-2">
            Кадры и постеры — TMDB. Рейтинги IMDb сохранены в демонстрационном
            наборе. Трейлеры открываются на YouTube.
          </CollapsibleContent>
        </Collapsible>
      </section>
      <section className="sample space-y-6" id="feedback">
        <SectionHeading>Состояния</SectionHeading>
        <div className="row">
          <Button onClick={() => toast.success("Изменения сохранены")}>
            Успех
          </Button>
          <Button
            variant="secondary"
            onClick={() => toast.info("Доступна новая подборка")}
          >
            Уведомление
          </Button>
          <Button
            variant="outline"
            onClick={() => toast.error("Не удалось загрузить каталог")}
          >
            Ошибка
          </Button>
        </div>
        <div className="examples">
          <Alert>
            <Info />
            <AlertTitle>Предпросмотр</AlertTitle>
            <AlertDescription>Данные хранятся в этой вкладке.</AlertDescription>
          </Alert>
          <Alert variant="destructive">
            <CircleAlert />
            <AlertTitle>Нет соединения</AlertTitle>
            <AlertDescription>
              Проверьте подключение к интернету.
            </AlertDescription>
          </Alert>
          <div className="flex items-center gap-4">
            <Skeleton className="aspect-[2/3] w-20" />
            <div className="grow space-y-3">
              <Skeleton className="h-4 w-4/5" />
              <Skeleton className="h-4 w-2/5" />
            </div>
          </div>
          <Empty className="border">
            <EmptyTitle>Фильмы не найдены</EmptyTitle>
            <EmptyDescription>Попробуйте другой запрос.</EmptyDescription>
          </Empty>
        </div>
        <div className="row">
          <Progress
            value={progress}
            className="w-40 grow"
            aria-label="Прогресс"
          />
          <output>{progress}%</output>
          <Button
            variant="secondary"
            onClick={() =>
              setProgress(progress === 100 ? 0 : Math.min(progress + 10, 100))
            }
          >
            {progress === 100 ? "Заново" : "+10%"}
          </Button>
        </div>
      </section>
      <section id="data" className="sample">
        <SectionHeading>Данные</SectionHeading>
        <div className="row">
          <Avatar className="size-11">
            <AvatarFallback>НМ</AvatarFallback>
          </Avatar>
          Гость
          <Separator
            orientation="vertical"
            className="data-[orientation=vertical]:h-6"
          />
          <Badge>Фильм</Badge>
          <Badge variant="secondary">Сериал</Badge>
          <Badge variant="outline">С субтитрами</Badge>
        </div>
        <p className="hint mt-10">
          This product uses the TMDB API but is not endorsed or certified by
          TMDB.
        </p>
      </section>
    </>
  );
}
