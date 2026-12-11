import { useState } from "react";
import { toast } from "sonner";
import {
  Plus,
  Check,
  Bookmark,
  Minus,
  Heart,
  Volume2,
  Trash2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Toggle } from "@/components/ui/toggle";
import {
  Tooltip,
  TooltipTrigger,
  TooltipContent,
} from "@/components/ui/tooltip";
import { ButtonGroup } from "@/components/ui/button-group";
import { Spinner } from "@/components/ui/spinner";
import { SectionHeading } from "@/components/section-heading";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { PasswordInput } from "@/components/form/inputs";
import {
  Field,
  FieldLabel,
  FieldError,
  FieldDescription,
} from "@/components/ui/field";
import { Slider } from "@/components/ui/slider";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectItem,
  SelectContent,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

export function Controls() {
  const [count, setCount] = useState(2);
  const [saved, save] = useState(false);
  const [level, setLevel] = useState([65]);
  const [mail, setMail] = useState("cinema@");
  const invalid = !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail);
  return (
    <>
      <section id="buttons" className="sample space-y-5">
        <SectionHeading>Кнопки</SectionHeading>
        <div className="row">
          <Button aria-pressed={saved} onClick={() => save(!saved)}>
            {saved ? <Check /> : <Plus />}
            {saved ? "Добавлено" : "Добавить"}
          </Button>
          {(
            [
              ["secondary", "Вторичная"],
              ["glass", "Стекло"],
              ["outline", "Контурная"],
              ["ghost", "Без фона"],
              ["link", "Ссылка"],
              ["destructive", "Удалить"],
            ] as const
          ).map(([variant, label]) => (
            <Button
              key={variant}
              variant={variant}
              onClick={() => toast("Вариант кнопки · " + variant)}
            >
              {variant === "destructive" && <Trash2 />}
              {label}
            </Button>
          ))}
        </div>
        <div className="row">
          <Button disabled>Недоступно</Button>
          <Button disabled variant="secondary">
            <Spinner />
            Загрузка
          </Button>
          <Toggle
            className="size-11 data-[state=on]:[&_svg]:fill-current"
            aria-label="Нравится"
          >
            <Heart className="size-5" />
          </Toggle>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                size="icon"
                aria-label="Закладка"
                variant="outline"
                aria-pressed={saved}
                onClick={() => save(!saved)}
              >
                <Bookmark className={saved ? "fill-current" : ""} />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Закладка</TooltipContent>
          </Tooltip>
          <ButtonGroup aria-label="Количество">
            <Button
              variant="secondary"
              disabled={count === 0}
              size="icon"
              aria-label="Уменьшить"
              onClick={() => setCount(count - 1)}
            >
              <Minus />
            </Button>
            <output className="grid min-w-12 place-items-center bg-surface">
              {count}
            </output>
            <Button
              variant="secondary"
              aria-label="Увеличить"
              size="icon"
              onClick={() => setCount(count + 1)}
            >
              <Plus />
            </Button>
          </ButtonGroup>
        </div>
      </section>
      <section id="fields" className="sample">
        <SectionHeading>Поля ввода</SectionHeading>
        <div className="examples">
          <Field>
            <FieldLabel htmlFor="kit-login">Логин</FieldLabel>
            <Input autoComplete="off" id="kit-login" placeholder="Ваш логин" />
          </Field>
          <Field>
            <FieldLabel htmlFor="kit-user">Имя профиля</FieldLabel>
            <Input id="kit-user" disabled value="Гость" />
          </Field>
          <Field data-invalid={invalid}>
            <FieldLabel htmlFor="kit-email">Email</FieldLabel>
            <Input
              id="kit-email"
              type="email"
              value={mail}
              onChange={(e) => setMail(e.target.value)}
              aria-invalid={invalid}
              aria-describedby="mail-status"
            />
            {invalid ? (
              <FieldError id="mail-status">
                Введите email в формате name@example.com
              </FieldError>
            ) : (
              <FieldDescription id="mail-status">
                Формат верный
              </FieldDescription>
            )}
          </Field>
          <Field>
            <FieldLabel htmlFor="kit-pass">Пароль</FieldLabel>
            <PasswordInput
              id="kit-pass"
              aria-describedby="pass-note"
              autoComplete="new-password"
              placeholder="Введите пароль"
            />
            <FieldDescription id="pass-note">
              Минимум 8 символов
            </FieldDescription>
          </Field>
          <Field className="col-span-full">
            <FieldLabel htmlFor="kit-note">Заметка о фильме</FieldLabel>
            <Textarea
              rows={3}
              id="kit-note"
              placeholder="Запомнившаяся сцена"
            />
          </Field>
        </div>
      </section>
      <section className="sample" id="controls">
        <SectionHeading>Переключатели</SectionHeading>
        <div className="examples">
          <Field>
            <FieldLabel htmlFor="language">Язык</FieldLabel>
            <Select defaultValue="ru">
              <SelectTrigger id="language" className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ru">Русский</SelectItem>
                <SelectItem value="en">English</SelectItem>
              </SelectContent>
            </Select>
          </Field>
          <div className="space-y-4">
            <Label htmlFor="volume">
              <Volume2 size={18} />
              Громкость · {level[0]}%
            </Label>
            <Slider
              className="h-8"
              id="volume"
              aria-label="Громкость"
              value={level}
              onValueChange={setLevel}
            />
          </div>
          <RadioGroup aria-label="Качество" defaultValue="Авто" className="row">
            {["Авто", "1080p", "720p"].map((v) => (
              <Label className="min-h-11 cursor-pointer" key={v}>
                <RadioGroupItem value={v} />
                {v}
              </Label>
            ))}
          </RadioGroup>
          <div className="row">
            <Label className="min-h-11 cursor-pointer">
              <Checkbox defaultChecked />
              Субтитры
            </Label>
            <Label className="min-h-11 cursor-pointer">
              <Switch defaultChecked />
              Автовоспроизведение
            </Label>
          </div>
        </div>
      </section>
    </>
  );
}
