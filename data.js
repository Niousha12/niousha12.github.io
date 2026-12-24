/* EDIT THIS FILE to update your website. */
window.SITE_DATA = {
  // Add assets/portrait.jpg to replace the placeholder automatically.
  links: [
    {label:'Google Scholar', url:'https://scholar.google.com/citations?user=5ugabKEAAAAJ&hl=en', icon:'♧'},
    {label:'GitHub', url:'https://github.com/Niousha12', icon:'⌘'},
    {label:'LinkedIn', url:'https://www.linkedin.com/in/niousha-sadjadi-5b3a52270/', icon:'in'},
    {label:'Resume', url:'assets/Niousha_Sadjadi_Resume.pdf', icon:'▤'}
  ],
  researchInterests: [
    'Self-Supervised Learning',
    'Hierarchical Representation Learning',
    'Multimodal Learning',
    'Biological Foundation Models',
    'Computational Genomics',
    'Biodiversity Informatics'
  ],
  // Papers are sorted by year (newest first); papers from the same year keep the order below.
  // Each paper shows a drawing chosen by art: 'dna', 'heatmap', 'protein' or 'network'.
  // To use your own picture instead, add image:'assets/papers/barcodebert.png' to that paper.
  publications: [
    {
      id:'barcodebert', year:2026, art:'dna', image:'assets/papers/barcodebert.jpg',
      title:'BarcodeBERT: Transformers for Biodiversity Analyses',
      authors:'Pablo Millan Arias*, Niousha Sadjadi*, Monireh Safari, ZeMing Gong, Austin T. Wang, Joakim Bruslund Haurum, Iuliia Zarubiieva, Dirk Steinke, Lila Kari, Angel X. Chang, Scott C. Lowe, Graham W. Taylor (* equal contribution)',
      venue:'Bioinformatics Advances, 6(1), vbag054, 2026',
      topics:['DNA','Biodiversity','Representation Learning','Foundation Models'],
      description:'A self-supervised transformer-based DNA foundation model that outperforms general-purpose DNA models in taxonomic classification, with 55× faster inference than BLAST sequence alignment.',
      links:[{label:'Paper',url:'https://doi.org/10.1093/bioadv/vbag054'},{label:'Code',url:'https://github.com/bioscan-ml/BarcodeBERT'}],
      bibtex:`@article{millanarias2026barcodebert,
  title={BarcodeBERT: transformers for biodiversity analyses},
  author={Millan Arias, Pablo and Sadjadi, Niousha and Safari, Monireh and Gong, ZeMing and Wang, Austin T. and Haurum, Joakim Bruslund and Zarubiieva, Iuliia and Steinke, Dirk and Kari, Lila and Chang, Angel X. and Lowe, Scott C. and Taylor, Graham W.},
  journal={Bioinformatics Advances},
  volume={6},
  number={1},
  pages={vbag054},
  year={2026},
  doi={10.1093/bioadv/vbag054}
}`
    },
    {
      id:'signatures', year:2026, art:'heatmap', image:'assets/papers/genomic-signatures.jpg',
      title:'Genome-wide Pervasiveness and Localized Variation of k-mer-based Genomic Signatures in Eukaryotes',
      authors:'Niousha Sadjadi, Camila P. E. de Souza, Gurjit S. Randhawa, Kathleen A. Hill, Lila Kari',
      venue:'Scientific Reports, 16, 19568, 2026',
      topics:['Genomic Signatures','k-mers','Computational Genomics'],
      description:'An analysis of genomic signatures across diverse species, revealing genome-wide consistency while identifying regions of localized variation.',
      links:[{label:'Paper',url:'https://doi.org/10.1038/s41598-026-40591-7'},{label:'Code',url:'https://github.com/Niousha12/Intragenomic_analysis'}],
      bibtex:`@article{sadjadi2026genomicsignatures,
  title={Genome-wide pervasiveness and localized variation of k-mer-based genomic signatures in eukaryotes},
  author={Sadjadi, Niousha and de Souza, Camila P. E. and Randhawa, Gurjit S. and Hill, Kathleen A. and Kari, Lila},
  journal={Scientific Reports},
  volume={16},
  pages={19568},
  year={2026},
  doi={10.1038/s41598-026-40591-7}
}`
    },
    {
      id:'isoalign', year:2026, art:'protein', image:'assets/papers/isoalign.webp',
      title:'IsoAlign: Isoform-Aware DNA-Protein Alignment via Joint-Embedding Predictive Architectures',
      authors:'Niousha Sadjadi, Arman Seyed-Ahmadi, Tony Tu, Micaela Elisa Consens, Kerr Ding, Alif Munim, Lila Kari, Zehui Li, Barry B. Rubin, Bo Wang, Vallijah Subasri',
      venue:'arXiv preprint, arXiv:2611.00241, 2026 · Under review at ICLR 2027',
      topics:['DNA–Protein','Multimodal Learning','Representation Learning','Foundation Models'],
      description:'A multimodal framework that uses Joint-Embedding Predictive Architectures (JEPA) to align DNA transcripts with their protein isoforms, improving genomic foundation models on tasks such as variant effect prediction.',
      links:[{label:'arXiv',url:'https://arxiv.org/abs/2611.00241'}],
      bibtex:`@article{sadjadi2026isoalign,
  title={IsoAlign: Isoform-Aware DNA-Protein Alignment via Joint-Embedding Predictive Architectures},
  author={Sadjadi, Niousha and Seyed-Ahmadi, Arman and Tu, Tony and Consens, Micaela Elisa and Ding, Kerr and Munim, Alif and Kari, Lila and Li, Zehui and Rubin, Barry B. and Wang, Bo and Subasri, Vallijah},
  journal={arXiv preprint arXiv:2611.00241},
  year={2026}
}`
    },
    {
      id:'kmex', year:2026, art:'network', image:'assets/papers/kmex.webp',
      title:'KmeX: A Computational Tool Linking DNA Sequences and k-mer Frequency Profiles',
      authors:'Niousha Sadjadi, et al.',
      venue:'Manuscript in preparation',
      topics:['Genomic Signatures','k-mers','Computational Genomics','Visualization'],
      description:'A cross-platform GUI toolkit for alignment-free genomic analysis and visualization.',
      links:[{label:'Code',url:'https://github.com/Kari-Genomics-Lab/KmeX'}],
      bibtex:`@unpublished{sadjadikmex,
  title={KmeX: A Computational Tool Linking DNA Sequences and k-mer Frequency Profiles},
  author={Sadjadi, Niousha and others},
  note={Manuscript in preparation}
}`
    },
    {
      id:'mkd', year:2021, art:'network', image:'assets/papers/multiresolution-kd.jpg',
      title:'Multiresolution Knowledge Distillation for Anomaly Detection',
      authors:'Mohammadreza Salehi, Niousha Sadjadi, Soroosh Baselizadeh, Mohammad H. Rohban, Hamid R. Rabiee',
      venue:'IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR), pp. 14902–14912, 2021',
      topics:['Computer Vision','Anomaly Detection'],
      description:'A multiresolution knowledge distillation framework for unsupervised image anomaly detection and localization, outperforming prior methods by 9.7% in AUROC on the MVTecAD benchmark.',
      links:[{label:'Paper',url:'https://openaccess.thecvf.com/content/CVPR2021/papers/Salehi_Multiresolution_Knowledge_Distillation_for_Anomaly_Detection_CVPR_2021_paper.pdf'},{label:'arXiv',url:'https://arxiv.org/abs/2011.11108'},{label:'Code',url:'https://github.com/rohban-lab/Knowledge_Distillation_AD'}],
      bibtex:`@inproceedings{salehi2021multiresolution,
  title={Multiresolution Knowledge Distillation for Anomaly Detection},
  author={Salehi, Mohammadreza and Sadjadi, Niousha and Baselizadeh, Soroosh and Rohban, Mohammad H. and Rabiee, Hamid R.},
  booktitle={Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)},
  pages={14902--14912},
  year={2021}
}`
    },
    {
      id:'puzzleae', year:2020, art:'heatmap', image:'assets/papers/puzzle-ae.jpg',
      title:'Puzzle-AE: Novelty Detection in Images through Solving Puzzles',
      authors:'Mohammadreza Salehi, Ainaz Eftekhar*, Niousha Sadjadi*, Mohammad Hossein Rohban, Hamid R. Rabiee (* equal contribution)',
      venue:'arXiv preprint, arXiv:2008.12959, 2020',
      topics:['Computer Vision','Anomaly Detection','Self-Supervised Learning'],
      description:'Novelty detection in images using puzzle solving as a self-supervised training task.',
      links:[{label:'arXiv',url:'https://arxiv.org/abs/2008.12959'}],
      bibtex:`@article{salehi2020puzzleae,
  title={Puzzle-AE: Novelty Detection in Images through Solving Puzzles},
  author={Salehi, Mohammadreza and Eftekhar, Ainaz and Sadjadi, Niousha and Rohban, Mohammad Hossein and Rabiee, Hamid R.},
  journal={arXiv preprint arXiv:2008.12959},
  year={2020}
}`
    }
  ],
  awards: [
    {name:'Go-Bell Scholarship',organization:'University of Waterloo',date:'2023'},
    {name:'Dr. Derick Wood Graduate Scholarship in Computer Science',organization:'University of Waterloo',date:'2023'},
    {name:'David R. Cheriton Graduate Scholarship',organization:'University of Waterloo',date:'2022'},
    {name:'Provost Doctoral Entrance Award (PDEA) for Women',organization:'University of Waterloo',date:'2022'}
  ],
  // To make a card open the poster, set preview to an image path and/or pdf to a PDF path.
  // Examples: assets/poster-barcodebert.jpg, posters/barcodebert.pdf
  posters: [
    {type:'Invited talk',title:'Inference with Genomic Pretrained Models',event:'Workshop on AI for Biodiversity Research, iBOL 2026',preview:'',pdf:'',art:'dna'},
    {type:'Poster',title:'KmeX: Analysis and Visualization of Human k-mer-Based Genomic Signature',event:'American Society of Human Genetics (ASHG) 2026',preview:'',pdf:'',art:'heatmap'},
    {type:'Invited talk',title:'Student-Led Session: AI and Visualization',event:'Environmental Mutagenesis and Genomics Society (EMGS) 2026',preview:'',pdf:'',art:'network'},
    {type:'Poster',title:'KmeX: Interactive Analysis and Visualization of k-mer-Based Genomic Signatures',event:'Environmental Mutagenesis and Genomics Society (EMGS) 2026',preview:'',pdf:'',art:'heatmap'},
    {type:'Poster',title:'KmeX: A Computational Tool Linking DNA Sequences and k-mer Frequency Profiles',event:'Unconventional Computation and Natural Computation (UCNC) 2026',preview:'',pdf:'',art:'network'},
    {type:'Poster',title:'BarcodeBERT: Transformers for Biodiversity Analysis',event:'Workshop on Self-Supervised Learning, NeurIPS 2023',preview:'',pdf:'',art:'dna'}
  ],
  beyondDescription:'Outside research, I enjoy dancing, playing the piano, and swimming.',
  interests:[{icon:'✦',name:'Dancing',detail:'Ballet and salsa'},{icon:'♪',name:'Piano',detail:'Playing music'},{icon:'≈',name:'Swimming',detail:'Time in the water'}]
};
