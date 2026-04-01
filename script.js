const flowersData = [
    {
      id: 1,
      title: "Агапантус",
      shortDesc: "Агапантус – это многолетнее растение, которое производит большие, поразительные гроздья синих или белых трубчатых цветов на высоких стеблях.",
      fullInfo: "Агапантус – это многолетнее растение, которое производит большие, поразительные гроздья синих или белых трубчатых цветов на высоких стеблях. Листья длинные и узкие, а родом растение из Южной Африки. Агапантус часто используют в качестве садового декоративного растения, он растет в хорошо дренированной почве на полном солнце или в полутени. Это выносливое растение и может переносить засушливые условия. Агапантус цветет в конце весны – начале лета, что делает его отличным дополнением к любому саду для придания ему ярких красок в это время.",
      imageUrl: "https://flowry.ru/wp-content/uploads/2023/01/agapantus.jpg"  // красивое placeholder, но с тематическим оттенком
    },
    {
      id: 2,
      title: "Аллиум",
      shortDesc: "Аллиум – род многолетних луковичных растений семейства Amaryllidaceae, родом из Европы, Азии и Северной Африки. ",
      fullInfo: "Аллиум – род многолетних луковичных растений семейства Amaryllidaceae, родом из Европы, Азии и Северной Африки. Они широко известны как декоративный лук и ценятся за свои крупные, эффектные цветочные головки, цвет которых может варьироваться от белого до фиолетового.",
      imageUrl: "https://flowry.ru/wp-content/uploads/2023/01/allium.jpg"
    },
    {
      id: 3,
      title: "Амариллис",
      shortDesc: "Амариллис – популярное луковичное растение, известное своими крупными, яркими цветами красного, розового, белого и оранжевого оттенков. ",
      fullInfo: "Амариллис – популярное луковичное растение, известное своими крупными, яркими цветами красного, розового, белого и оранжевого оттенков. Их часто используют в цветочных композициях и букетах, а также в садовых композициях. Их также принято дарить в качестве подарков в праздничные дни. Они просты в выращивании, их можно сажать как в помещении, так и на открытом воздухе, они требуют хорошо дренированной почвы и полного солнца или частичного затенения.",
      imageUrl: "https://flowry.ru/wp-content/uploads/2023/04/amarillis.jpg"
    },
    {
      id: 4,
      title: "Дельфиниум",
      shortDesc: "Дельфиниум – это прекрасный цветок, который поражает своей красотой и грацией. ",
      fullInfo: "Дельфиниум – это прекрасный цветок, который поражает своей красотой и грацией. Его высокие стебли, покрытые красивыми цветками различных оттенков, делают его незаменимым элементом при создании эффектных букетов и декоративных композиций.",
      imageUrl: "https://flowry.ru/wp-content/uploads/2023/04/delfinium-1.jpg"
    },
    {
      id: 5,
      title: "Каллы",
      shortDesc: "Каллы – это изысканные цветы, которые привлекают внимание своей элегантностью и изяществом. ",
      fullInfo: "Каллы – это изысканные цветы, которые привлекают внимание своей элегантностью и изяществом. Эти цветы имеют яркие и насыщенные цвета, которые могут быть различными – от белого до красного и фиолетового.",
      imageUrl: "https://flowry.ru/wp-content/uploads/2023/04/ally.jpg"
    },
    {
      id: 6,
      title: "Лаванда",
      shortDesc: "Лаванда – невероятно красивый и ароматный цветок, который знаком каждому любителю флористики.",
      fullInfo: "Лаванда – невероятно красивый и ароматный цветок, который знаком каждому любителю флористики. Этот цветок издревле использовался как ароматическое растение, а также как приправа для приготовления блюд. Лаванда известна своими успокаивающими свойствами, и часто используется в косметических и медицинских целях.",
      imageUrl: "https://flowry.ru/wp-content/uploads/2023/04/lavanda.jpg"
    }
  ];


  function renderCatalog() {
    const gridContainer = document.getElementById('cardsGrid');
    if (!gridContainer) return;

    
    gridContainer.innerHTML = '';

    flowersData.forEach(flower => {
      const card = document.createElement('article');
      card.className = 'card';
      
      card.setAttribute('data-id', flower.id);

      const img = document.createElement('img');
      img.src = flower.imageUrl;
      img.alt = flower.title;
      img.className = 'card-image';
      img.loading = 'lazy';

      
      const contentDiv = document.createElement('div');
      contentDiv.className = 'card-content';

      const titleEl = document.createElement('h3');
      titleEl.className = 'card-title';
      titleEl.textContent = flower.title;

      const descEl = document.createElement('p');
      descEl.className = 'card-description';
      descEl.textContent = flower.shortDesc;

      const detailsBtn = document.createElement('button');
      detailsBtn.className = 'btn-details';
      detailsBtn.textContent = 'Подробнее';
      

      detailsBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        openModalById(flower.id);
      });

      contentDiv.appendChild(titleEl);
      contentDiv.appendChild(descEl);
      contentDiv.appendChild(detailsBtn);

      card.appendChild(img);
      card.appendChild(contentDiv);

      gridContainer.appendChild(card);
    });
  }

  function openModalById(flowerId) {
    const flower = flowersData.find(f => f.id === flowerId);
    if (!flower) return;

    const modal = document.getElementById('flowerModal');
    const modalImg = document.getElementById('modalImg');
    const modalTitle = document.getElementById('modalTitle');
    const modalExtra = document.getElementById('modalExtra');

    if (modalImg && modalTitle  && modalExtra) {
      modalImg.src = flower.imageUrl;
      modalImg.alt = flower.title;
      modalTitle.textContent = flower.title;
      modalExtra.innerHTML = flower.fullInfo;
      modal.classList.add('active');
      document.body.style.overflow = 'hidden'; 
    }
  }

  function closeModal() {
    const modal = document.getElementById('flowerModal');
    if (modal) {
      modal.classList.remove('active');
      document.body.style.overflow = ''; 
    }
  }

  
  function setupModalEvents() {
    const modal = document.getElementById('flowerModal');
    if (!modal) return;

    const closeBtn = document.getElementById('closeModalBtn');
    if (closeBtn) {
      closeBtn.addEventListener('click', closeModal);
    }

    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        closeModal();
      }
    });
  }


  document.addEventListener('DOMContentLoaded', () => {
    renderCatalog();      
    setupModalEvents();   
  });