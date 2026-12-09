import Link from "next/link";

export const metadata = {
  title: "NVIDIA NCA-GENL, 입문 자격증이라는데 입문이 아니었다 - 이준현",
  description: "NVIDIA 생성형 AI 자격증 NCA-GENL은 Associate, 입문 등급이다. 그런데 공식 출제 범위를 열어 보니 트랜스포머 구조를 알고, 그걸 응용해 LLM을 튜닝하고, 만든 모델을 계속 평가하고 고쳐 나가는 일까지 들어 있었다. 공식 페이지와 원 논문을 따라가며 왜 실무에서 굴러 본 사람의 시험인지 정리했다.",
};

export default function NvidiaNcaGenlPage() {
  return (
    <article className="container py-10 lg:py-16 max-w-3xl mx-auto">
      <div className="space-y-4 mb-8">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <span>2026.12.09</span>
          <span>&middot;</span>
          <span>글</span>
        </div>
        <h1 className="text-3xl font-bold tracking-tight lg:text-4xl">
          NVIDIA NCA-GENL, 입문 자격증이라는데 입문이 아니었다
        </h1>
        <div className="flex flex-wrap gap-2">
          {["AI", "LLM", "NVIDIA", "자격증", "NCA-GENL"].map((tag) => (
            <span key={tag} className="px-2.5 py-0.5 rounded-full bg-secondary text-secondary-foreground text-sm font-medium">
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div className="prose dark:prose-invert max-w-none space-y-8">

        {/* 도입 */}
        <p>
          LLM 쪽 자격증을 찾아보다가 NVIDIA 생성형 AI 자격증 <strong>NCA-GENL</strong>을 알게 됐다.
          NVIDIA 자격증 체계에서 Associate는 입문 등급이고, 공식 페이지도 첫 문단에서 이 자격증을 &quot;entry-level credential&quot;이라고 소개한다.
          그래서 가벼운 마음으로 공식 페이지의 출제 범위를 열어 봤다.
        </p>

        <p>
          읽을수록 입문이라는 말이 안 붙었다. <strong>실무에서 LLM을 굴려 본 적이 없으면 따지도 못하게 설계했다</strong>는 느낌이었다.
          트랜스포머 구조를 이해하고 있어야 하고, 그 구조를 응용해서 LLM을 튜닝할 줄 알아야 하고, 만든 모델을 계속 평가하고 고쳐 나가는 법까지 알아야 한다.
          이 글은 공식 페이지의 출제 범위와 거기 걸린 읽을거리를 따라가며 왜 그렇게 느꼈는지 정리한 기록이다.
        </p>

        <section>
          <h2>시험 정보부터</h2>
          <table>
            <thead>
              <tr>
                <th>항목</th>
                <th>내용</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>정식 명칭</td><td>NVIDIA-Certified Associate: Generative AI LLMs (NCA-GENL)</td></tr>
              <tr><td>시간</td><td>60분</td></tr>
              <tr><td>문항</td><td>객관식 50~60문항</td></tr>
              <tr><td>응시료</td><td>125달러</td></tr>
              <tr><td>언어</td><td>영어 (한국어 시험 없음)</td></tr>
              <tr><td>접수</td><td>Certiverse 계정을 만들고 날짜·시간을 골라 예약</td></tr>
              <tr><td>결과</td><td>합격·불합격만 나오고 점수는 알려 주지 않는다</td></tr>
              <tr><td>유효기간</td><td>발급 후 2년, 갱신은 다시 응시해서</td></tr>
              <tr><td>재응시</td><td>14일을 기다려야 하고 12개월에 최대 5번</td></tr>
            </tbody>
          </table>
          <p>
            2026년 12월 9일에 공식 시험 페이지와 자격증 목록 페이지의 FAQ에서 확인한 값이다. 가격과 정책은 바뀔 수 있다고 적혀 있으니 예약 전에 한 번 더 보는 게 좋다.
            FAQ에 따르면 원격으로 응시할 때는 보안 브라우저를 설치하고, 시험 내내 영상과 음성으로 감독을 받는다.
          </p>
          <p>
            60분에 50~60문항이면 한 문제에 1분 남짓이다. 개념을 떠올려서 풀 시간은 없고 읽자마자 알아봐야 한다.
            그것도 영어로 읽어야 한다.
          </p>
        </section>

        <section>
          <h2>&quot;입문&quot;은 지식이 아니라 자리를 말한다</h2>
          <p>
            입문이 아니라고 느낀 이유를 찾으려고 공식 페이지가 이 자격증의 대상을 어떻게 적었는지부터 봤다.
            대상은 <strong>생성형 AI LLM 어소시에이트 개발자</strong>다. 생성형 AI LLM 시스템의 개발, 프로그래밍, 품질 보증에 기여하는 사람이고,
            팀과 함께 데이터셋을 만들고 모델을 골라 학습시키고 모델 테스트와 디버깅을 한다. 애플리케이션에 모델을 배포하는 것을 이해해야 하고,
            소프트웨어를 설계하고 만들고 시스템을 업데이트하며 유지하는 일까지 맡는다.
          </p>
          <p>
            이건 LLM에 처음 관심이 생긴 사람의 모습이 아니다. <strong>LLM 팀에 막 합류한 주니어 개발자</strong>의 모습이다.
            출제 주제를 읽어 보면 이게 더 분명해진다. 주제 상당수에 감독 아래에서(under supervision) 하거나 보조한다(assist)는 말이 붙어 있다.
            시니어의 감독 아래 모델 학습과 최적화를 보조하고, 배포를 보조하고, 스크립트를 작성한다.
          </p>
          <p>
            그러니까 Associate가 가리키는 건 <strong>지식의 난이도가 아니라 팀 안에서의 자리</strong>다. 일의 범위는 시니어와 같은 LLM 개발 전체이고
            책임만 작다. 입문 등급인데 입문이 아니라고 느낀 건 이 차이 때문이었다.
          </p>
          <p>
            같은 이름의 윗단계도 있다. Professional 등급의 NCP-GENL은 2시간에 200달러이고, 공식 목록은 이 자격증을 고급 분산 학습과 파인튜닝 전략으로
            LLM을 설계하고 학습시키고 최적화하는 능력을 인증한다고 소개한다. 이 사다리의 꼭대기가 LLM을 직접 학습시키는 사람이니 맨 아래 칸도 그만큼 높다.
          </p>
        </section>

        <section>
          <h2>출제 비중: 프롬프트 잘 쓰는 시험이 아니다</h2>
          <p>공식 페이지에 나온 다섯 영역과 비중이다.</p>
          <table>
            <thead>
              <tr>
                <th>영역</th>
                <th>비중</th>
                <th>공식 페이지에 적힌 주요 내용</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>머신러닝·AI 핵심 지식</td>
                <td>30%</td>
                <td>RAG·챗봇·요약기 구축, RAG용 데이터 임베딩, 임베딩 모델 선택, 프롬프트 엔지니어링, 피처 엔지니어링과 교차 검증, 논문으로 LLM 흐름 파악</td>
              </tr>
              <tr>
                <td>소프트웨어 개발</td>
                <td>24%</td>
                <td>필요한 데이터·하드웨어·소프트웨어 구성 파악, 확장성·성능·안정성 평가, 데이터 수집과 실험 과정 모니터링, 스크립트 작성</td>
              </tr>
              <tr>
                <td>실험</td>
                <td>22%</td>
                <td>사전학습·파인튜닝·RLHF용 데이터 준비(스크래핑, 토큰화), 학습 최적화, 벤치마킹, 모델과 파이프라인 실험, 비용·이식성 평가</td>
              </tr>
              <tr>
                <td>데이터 분석</td>
                <td>14%</td>
                <td>손실 함수나 설명 분산 같은 통계 지표로 모델 비교, 차트로 결과 전달, 대규모 데이터에서 인사이트 추출</td>
              </tr>
              <tr>
                <td>신뢰할 수 있는 AI</td>
                <td>10%</td>
                <td>윤리 원칙, 개인정보와 동의의 균형, 편향 최소화, 신뢰성을 높이는 기술</td>
              </tr>
            </tbody>
          </table>
          <p>
            &quot;생성형 AI 자격증&quot;이라는 이름을 보면 프롬프트를 잘 쓰는지 묻는 시험을 떠올리기 쉽다. 그런데 프롬프트 엔지니어링은 30% 영역 안의 한 줄이다.
            소프트웨어 개발, 실험, 데이터 분석을 합치면 60%다. 프롬프트를 많이 써 봤다는 것과 LLM으로 무언가를 만들어 봤다는 것은 다른 경험이고, 이 시험은 뒤쪽을 묻는다.
          </p>
          <p>
            범위를 읽으며 내가 정리한 요구 사항은 세 가지다. 트랜스포머 구조를 알아야 하고, 그걸 응용해서 튜닝해야 하고, 한 번 만들고 끝내지 않고 계속 고쳐 나가야 한다.
          </p>
        </section>

        <section>
          <h2>하나, 트랜스포머 구조를 알아야 한다</h2>
          <p>
            재미있는 건 주제 목록에 &quot;트랜스포머&quot;라는 단어가 직접 나오지 않는다는 점이다. 대신 핵심 지식 영역의 읽을거리에
            <strong> &quot;Attention Is All You Need&quot;</strong>와 LoRA 논문이 있고, 소프트웨어 개발 영역의 읽을거리에는 BERT 논문이 있다.
            주제 목록에도 &quot;연구 논문을 읽고 새로운 LLM 흐름을 파악한다&quot;는 항목이 있다. 입문 자격증이 원 논문을 읽으라고 하는 셈이다.
          </p>
          <p>
            주제 목록에서 구조를 직접 건드리는 항목도 있다. RAG에 쓸 임베딩 모델을 고르고, 학습 데이터를 토큰화한다. 둘 다 트랜스포머가 문장을 어떻게 받아들이는지 알아야
            고를 수 있는 일이다. 이 시험에서 &quot;트랜스포머를 안다&quot;는 대략 이 정도를 말한다고 봤다.
          </p>
          <ul>
            <li><strong>토큰화와 컨텍스트 창</strong>: 문장이 토큰으로 쪼개지고 모델은 정해진 길이의 토큰만 본다. 비용과 지연시간도 토큰 수에 크게 좌우된다.</li>
            <li><strong>임베딩</strong>: 토큰이 벡터가 되고, 의미가 가까운 문장은 가까운 벡터가 된다. RAG의 검색이 이 위에서 돈다.</li>
            <li><strong>셀프 어텐션</strong>: 각 토큰이 다른 토큰을 얼마나 참고할지 계산해서 문맥을 섞는다. Q, K, V가 여기서 나온다.</li>
            <li><strong>인코더와 디코더</strong>: BERT 같은 인코더는 문장 전체를 양방향으로 보고 이해와 임베딩에 강하다. GPT 계열 디코더는 앞 토큰만 보면서 다음 토큰을 만든다.</li>
          </ul>
          <p>
            셀프 어텐션은 코드로 쓰면 몇 줄이다. 공식 주제에 NumPy가 나오니 NumPy로 적었다.
          </p>
          <pre><code>{`import numpy as np

def attention(Q, K, V):
    d_k = Q.shape[-1]
    scores = Q @ K.T / np.sqrt(d_k)   # 토큰끼리 얼마나 관련 있는지
    weights = np.exp(scores - scores.max(axis=-1, keepdims=True))
    weights /= weights.sum(axis=-1, keepdims=True)  # softmax
    return weights @ V                 # 관련도만큼 값을 섞는다`}</code></pre>
          <p>
            디코더는 여기에 마스크를 하나 더 건다. 아직 생성하지 않은 뒤쪽 토큰의 점수를 지워서 앞 토큰만 보게 하는 것이다.
            이 몇 줄을 이해하면 &quot;왜 생성에는 디코더를 쓰는가&quot;, &quot;왜 문서 검색용 임베딩에는 인코더 모델을 쓰는가&quot; 같은 질문에 외운 답이 아니라 구조로 답할 수 있다.
          </p>
        </section>

        <section>
          <h2>둘, 그 구조를 응용해서 튜닝한다</h2>
          <p>
            실험 영역(22%)의 첫 줄들이 이렇다. 모델 학습과 학습 최적화를 보조하고, <strong>사전학습·파인튜닝·RLHF에 쓸 대규모 데이터셋을 준비</strong>한다.
            준비에는 스크래핑과 토큰화가 들어간다. 사람이 직접 답변을 평가해 데이터를 만드는 RLHF 데이터 수집도 알고 있거나 참여해 본 적이 있어야 한다.
            모델을 API로 부르기만 해서는 닿지 않는 범위다.
          </p>
          <p>
            읽을거리에 LoRA 논문이 있는 이유도 여기서 이어진다. LoRA는 원래 가중치를 얼려 두고 옆에 작은 저랭크 행렬 두 개만 붙여 학습한다.
            논문은 GPT-3 175B를 Adam으로 전체 파인튜닝하는 것과 비교해 학습할 파라미터 수를 1만 분의 1로, GPU 메모리를 3분의 1로 줄였다고 보고한다.
            그런데 이 행렬을 어디에 붙이느냐를 정하려면 구조를 알아야 한다. 논문은 주로 <strong>어텐션의 Q, V 가중치</strong>에 붙여 실험했다.
            앞 절의 Q, K, V를 모르면 LoRA는 설정 파일에 숫자 몇 개를 넣는 일로만 남는다.
          </p>
          <p>
            튜닝을 할지 말지 정하는 것도 범위다. 핵심 지식 영역에 RAG 구축과 프롬프트 엔지니어링이, 실험 영역에 파인튜닝이 같이 있으니 셋 중 무엇을 고를지도 설명할 수 있어야 한다.
            최신 문서를 답에 넣어야 하면 RAG, 말투나 출력 형식이나 도메인 지식을 모델에 새겨야 하면 파인튜닝, 둘 다 아니면 프롬프트로 충분할 수 있다.
            이 판단은 각 방법이 모델의 어디를 건드리는지 알아야 할 수 있다. 1분 안에 답해야 하는 객관식이라면 더 그렇다.
          </p>
        </section>

        <section>
          <h2>셋, 한 번 만들고 끝이 아니다</h2>
          <p>
            세 번째가 가장 실무 냄새가 났다. 대상 설명에 이미 &quot;시스템 업데이트를 유지한다&quot;가 있고, 주제 곳곳에 만든 뒤의 일이 들어 있다.
          </p>
          <ul>
            <li><strong>기존 모델을 평가하고 다듬고 벤치마킹한다.</strong> 처음 만든 모델이 아니라 이미 돌고 있는 모델을 다룬다.</li>
            <li><strong>통계 지표로 모델을 비교한다.</strong> 새 모델이 정말 나은지 손실 함수와 지표로 말해야 한다. 읽을거리에 scikit-learn의 Metrics and Scoring과 LM Evaluation Harness가 있다.</li>
            <li><strong>데이터 수집, 실험, 소프트웨어 과정을 모니터링한다.</strong> 읽을거리에 실험 기록 도구인 Weights &amp; Biases 시작 문서가 있다.</li>
            <li><strong>새 기술을 비용, 이식성, 호환성, 사용성으로 평가한다.</strong> 더 좋은 모델이 나왔을 때 갈아탈지를 근거로 정하는 일이다.</li>
            <li><strong>확장성, 성능, 안정성을 평가하며 배포를 보조한다.</strong> 읽을거리에 추론 최적화 글과 Triton Inference Server 시작 문서가 있다.</li>
          </ul>
          <p>
            모아 보면 기준 모델을 정하고, 바꾼 모델이 정말 나은지 지표로 확인하고, 그 과정을 기록해 다시 돌릴 수 있게 하고, 비용과 지연시간까지 따지는 일이다.
            여기에 신뢰할 수 있는 AI(10%)의 편향과 개인정보까지 더하면, 이 시험이 묻는 건 모델 하나를 만드는 법이 아니라
            <strong> 모델을 계속 지속 가능하게 개발하는 법</strong>이다. 데이터가 바뀌고 더 좋은 모델이 나오고 비용이 바뀌어도 근거를 갖고 고쳐 나가는 일이다.
          </p>
          <p>
            자격증 자체도 그렇게 만들어져 있다. 유효기간은 2년이고 갱신하려면 시험을 다시 봐야 한다. 이 분야에서 2년 전 지식은 그대로 쓰기 어렵다는 걸 시험이 먼저 인정하는 것 같았다.
          </p>
          <p>
            NVIDIA 시험답게 읽을거리 곳곳에 자사 도구도 깔려 있다. NeMo 모범 사례, Triton, TensorRT 시작 문서, 데이터 분석용 RAPIDS cuDF·cuML 문서가 있다.
            공식 주제 목록에서 NVIDIA라는 이름이 나오는 건 신뢰할 수 있는 AI 영역 정도인데, 읽을거리를 따라가면 GPU 위에서 LLM을 학습하고 서빙하는 흐름 하나가 그려진다.
          </p>
        </section>

        <section>
          <h2>그래서 실무에서 굴러 본 사람의 시험이다</h2>
          <p>
            세 가지를 나란히 놓으면 왜 실무에서 굴러 보지 않으면 따기 어렵게 느껴지는지 보인다. 각 항목이 책으로 외우기보다 <strong>한 번 겪어 봐야 감이 오는 것</strong>들이다.
            평가 점수가 왜 실행할 때마다 흔들리는지, 학습 데이터와 평가 데이터가 섞이면 무슨 일이 생기는지, 모델을 키웠더니 지연시간과 비용이 어떻게 되는지.
            이런 걸 객관식 보기 중에서 1분 안에 골라야 한다.
          </p>
          <p>
            그래서 따고 나면 <strong>LLM 이야기할 때만큼은 어깨 펴고 다녀도 될 것 같다</strong>. 트랜스포머 구조부터 튜닝, 평가, 배포, 신뢰성까지 LLM 개발을 한 바퀴 돌았다는 증명이라서다.
            다만 객관식이고 합격·불합격만 나오는 시험이라 직접 만들 수 있다는 증명까지는 아니다. LLM 개발의 지도를 갖고 있다는 증명에 가깝고, 그 지도는 2년마다 다시 그려야 한다.
          </p>
        </section>

        <section>
          <h2>준비한다면 이 순서로</h2>
          <ol>
            <li>
              <strong>공식 페이지의 영역별 주제와 읽을거리를 체크리스트로 만든다.</strong> 내가 확인할 때는 시험 페이지에 별도 파일 링크 없이 영역별 주제와 읽을거리가 페이지 안에 정리되어 있었다.
              아는 것과 모르는 것을 여기서 먼저 가른다.
            </li>
            <li>
              <strong>무료 자료로 빈 곳을 채운다.</strong> 공식 학습 경로에 있는 Fundamentals of Deep Learning은 강의 자료가 GitHub에 공개되어 있다.
              토큰화와 파인튜닝은 읽을거리에 연결된 Hugging Face LLM Course로 볼 수 있다.
            </li>
            <li>
              <strong>유료 과정은 필요할 때만 본다.</strong> 공식 추천 과정인 Rapid Application Development With Large Language Models (LLMs)가 있지만
              공식 페이지의 응시 조건은 &quot;생성형 AI와 LLM에 대한 기본 이해&quot; 하나뿐이라 과정 수강이 필수는 아니다.
            </li>
            <li>
              <strong>작게라도 직접 굴려 본다.</strong> 문서 몇 개로 RAG를 만들어 보고, 작은 모델을 LoRA로 튜닝해 보고, 튜닝 전후를 평가 지표로 비교해 본다.
              앞의 세 가지를 한 번씩 손으로 겪어 보는 셈이다.
            </li>
            <li>
              <strong>60분 타이머를 켜고 영어 문제를 푼다.</strong> 1분에 한 문제 속도와 영어 지문에 익숙해지는 게 마지막 단계다.
            </li>
          </ol>
          <p>
            공부 시간은 비중대로 나누는 게 맞다고 봤다. 핵심 지식(30%), 소프트웨어 개발(24%), 실험(22%)이 전체의 4분의 3이라 트랜스포머와 튜닝, 평가에 시간을 가장 많이 쓴다.
            신뢰할 수 있는 AI는 10%로 문항 수로 치면 5~6개 정도다. 비중은 작아도 개념만 정리하면 되는 영역이라 버리기에는 아깝다.
          </p>
        </section>

        <section>
          <h2>정리</h2>
          <ul>
            <li>NCA-GENL은 60분, 객관식 50~60문항, 125달러, 영어 시험이다. 합격·불합격만 나오고 2년마다 다시 응시해서 갱신한다.</li>
            <li>Associate라는 &quot;입문&quot;은 지식의 난이도가 아니라 <strong>LLM 팀에 막 합류한 개발자라는 자리</strong>를 가리킨다. 일의 범위는 LLM 개발 전체다.</li>
            <li>프롬프트 엔지니어링은 한 줄이고 소프트웨어 개발·실험·데이터 분석이 60%다.</li>
            <li>트랜스포머 구조를 알고, 그걸 응용해 튜닝하고, 만든 모델을 지표로 평가하며 계속 고쳐 나가는 일까지 범위에 들어 있다.</li>
            <li>그래서 실무에서 굴러 본 사람에게 유리하다. 따면 LLM 이야기할 때 어깨 펴도 되지만 직접 만들 수 있다는 증명은 아니고 2년짜리 지도에 가깝다.</li>
          </ul>
          <p>
            출제 범위와 읽을거리는 2026년 12월 9일 공식 페이지 기준이다. 공식 페이지는 합격 점수와 실제 문항 구성을 공개하지 않아서 이 글도 범위를 바탕으로 읽은 것이다.
          </p>
        </section>

        <section>
          <h2>참고</h2>
          <ul>
            <li>
              <a href="https://www.nvidia.com/en-us/learn/certification/generative-ai-llm-associate/" target="_blank" rel="noreferrer">
                NVIDIA — Generative AI LLMs Associate Certification (NCA-GENL)
              </a>
            </li>
            <li>
              <a href="https://www.nvidia.com/en-us/learn/certification/" target="_blank" rel="noreferrer">
                NVIDIA — Certification 목록과 FAQ (NCP-GENL, 재응시·갱신 규정)
              </a>
            </li>
            <li>
              <a href="https://arxiv.org/abs/1706.03762" target="_blank" rel="noreferrer">
                Vaswani et al. — Attention Is All You Need (2017)
              </a>
            </li>
            <li>
              <a href="https://arxiv.org/abs/1810.04805" target="_blank" rel="noreferrer">
                Devlin et al. — BERT: Pre-training of Deep Bidirectional Transformers for Language Understanding (2018)
              </a>
            </li>
            <li>
              <a href="https://arxiv.org/abs/2106.09685" target="_blank" rel="noreferrer">
                Hu et al. — LoRA: Low-Rank Adaptation of Large Language Models (2021)
              </a>
            </li>
            <li>
              <a href="https://github.com/NVDLI/fundamentals-of-deep-learning" target="_blank" rel="noreferrer">
                NVIDIA DLI — Fundamentals of Deep Learning 공개 강의 자료
              </a>
            </li>
          </ul>
        </section>

        <div className="mt-12 pt-8 border-t">
          <Link href="/blog" className="text-primary hover:underline">
            &larr; 목록으로 돌아가기
          </Link>
        </div>
      </div>
    </article>
  );
}
