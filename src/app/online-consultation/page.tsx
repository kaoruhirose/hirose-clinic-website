import LineText from "@/components/LineText";
import { EditorialSection, PageIntro, TextLink } from "@/components/Editorial";
import ReservationLink from "@/components/ReservationLink";
import { site, phoneDisplay } from "@/lib/site";

const benefits = [
  {
    title: "通院の負担を減らす",
    description: "診療所まで移動せずに受診できるため、遠くにお住まいの方や、通院が負担になる方にもご利用いただけます。",
  },
  {
    title: "住み慣れた家で",
    description: "周りを気にせず、気になることを落ち着いてお話しいただけます。",
  },
  {
    title: "外出を控えたいときに",
    description: "通院のための外出や、待合室で人と接する機会を減らせます。",
  },
];

const steps = [
  {
    title: "予約",
    description: site.lineUrl
      ? "診療開始後のご予約については、廣瀬診療所の公式LINEからご案内します。"
      : "診療開始後のご予約については、お電話でお問い合わせください。",
  },
  { title: "準備", description: "予約時間に、静かな場所でお待ちください。" },
  { title: "診察", description: "ビデオ通話にて医師が診察を行います。" },
  { title: "会計", description: "クレジットカードでのオンライン決済です。" },
  { title: "お薬", description: "保険診療は、お近くの薬局へ処方箋をデータでお送りします。自由診療の場合は、お薬をご自宅へ直接お届けします。" },
];

const questions = [
  {
    question: "初診でもオンライン診療は可能ですか？",
    answer: "診療開始後は、初診の方もご利用いただける予定です。ただし、症状によっては対面での診察が必要と判断される場合があります。",
  },
  {
    question: "費用はどのくらいかかりますか？",
    answer: "診察料は診療の内容によって異なります。システム利用料はいただかない予定です。",
  },
  {
    question: "どんな環境が必要ですか？",
    answer: "安定したインターネット環境と、スマートフォンやPC、タブレットが必要です。ビデオ通話のアプリをご用意いただく場合があります。詳しくは診療開始時にご案内します。",
  },
  {
    question: "お薬はどのように受け取れますか？",
    answer: "保険診療の場合は、お近くの薬局へ処方箋をデータでお送りします。自由診療の場合は、お薬をご自宅へ直接お届けします。",
  },
];

export default function OnlineConsultation() {
  return (
    <div className="page-shell">
      <div className="container">
        <PageIntro eyebrow="オンライン診療" title={<>いつもの場所で、<br />診療の時間を。</>} english="Across the distance, a space to be heard.">
          <p>ご自宅など落ち着ける場所から、画面越しに診察を受けていただけるよう準備を進めています。対面の診療と同じく、西洋医学と東洋医学の両方の見方を大切にします。</p>
          <p>オンライン診療は現在、システム構築中です。準備が整い次第、開始時期やご利用方法をご案内します。</p>
        </PageIntro>

        <EditorialSection label="診療について" title={<><span className="text-unit">通院がむずかしい</span><span className="text-unit">日にも。</span></>}>
          <ul className="rule-list">
            {benefits.map((benefit) => (
              <li key={benefit.title}>
                <h3>{benefit.title}</h3>
                <p>{benefit.description}</p>
              </li>
            ))}
          </ul>
        </EditorialSection>

        <EditorialSection label="開始後のご利用の流れ（予定）" title={<>ご予約から、<br />お薬まで。</>}>
          <ol className="steps">
            {steps.map((step) => (
              <li key={step.title}>
                <h3>{step.title}</h3>
                <p><LineText>{step.description}</LineText></p>
              </li>
            ))}
          </ol>
          <p>
            <ReservationLink className="text-link">
              オンライン診療のお問い合わせ方法<span aria-hidden="true">→</span>
            </ReservationLink>
          </p>
          <p className="quiet-note">
            {site.lineUrl
              ? <LineText>{"公式LINEの友だち追加・お問い合わせの案内へ移動します。"}</LineText>
              : "ご予約方法とお電話のご案内ページへ移動します。"}
          </p>
        </EditorialSection>

        <EditorialSection label="ご確認事項" title={<>受診の前に、<br />ご確認ください。</>}>
          <dl className="detail-list detail-list--questions">
            {questions.map((item) => (
              <div key={item.question}>
                <dt>{item.question}</dt>
                <dd>{item.answer}</dd>
              </div>
            ))}
          </dl>
        </EditorialSection>

        <EditorialSection label="お問い合わせ" title="お電話でのご相談">
          <div className="prose">
            <p>
              {site.lineUrl
                ? <LineText>{"ご予約・ご相談は、公式LINEが主な窓口です。お急ぎのときや、操作方法がわからないときは、お電話でもご相談いただけます。"}</LineText>
                : "操作方法や、症状がオンライン診療に適しているかなど、ご不明な点はお電話でご相談ください。"}
            </p>
            <p>
              {site.phone ? (
                <TextLink href={`tel:${site.phone}`}>{phoneDisplay}</TextLink>
              ) : (
                phoneDisplay
              )}
            </p>
            <p className="quiet-note">電話受付　{site.phoneHours}</p>
          </div>
        </EditorialSection>
      </div>
    </div>
  );
}
