/* EDIT THIS FILE to update your website. Replace placeholder URLs and poster files. */
window.SITE_DATA = {
  // Add assets/portrait.jpg to replace the placeholder automatically.
  links: [
    {label:'CV', url:'assets/Niousha_Sadjadi_CV.pdf', icon:'▤'},
    {label:'Google Scholar', url:'https://scholar.google.com/', icon:'♧'}, // Replace with your profile URL
    {label:'GitHub', url:'https://github.com/Niousha12', icon:'⌘'},
    {label:'LinkedIn', url:'https://www.linkedin.com/', icon:'in'} // Replace with your profile URL
  ],
  researchInterests: ['Machine Learning','Computational Genomics','Representation Learning','DNA Foundation Models','Biodiversity','Multi-omics'],
  publications: [
    {id:'barcodebert',year:2026,title:'BarcodeBERT: Transformers for Biodiversity Analysis',authors:'Niousha Sadjadi and collaborators',venue:'Bioinformatics Advances, 2026 · NeurIPS 2023 SSL Workshop',topics:['DNA','Biodiversity','Representation Learning','Foundation Models'],description:'Self-supervised transformer representations of DNA barcodes for biodiversity analysis.',art:'dna',links:[{label:'Journal',url:'https://doi.org/10.1093/bioadv/vbag054'},{label:'Code',url:'https://github.com/bioscan-ml/BarcodeBERT'}],bibtex:'@article{barcodebert2026,\n  title={BarcodeBERT: Transformers for Biodiversity Analysis},\n  year={2026},\n  note={Please verify author list and bibliographic details}\n}'},
    {id:'signatures',year:2026,title:'Genome-wide Pervasiveness and Localized Variation of k-mer-based Genomic Signatures in Eukaryotes',authors:'Niousha Sadjadi and collaborators',venue:'Scientific Reports, 2026',topics:['Genomic Signatures','k-mers','Computational Genomics'],description:'Investigating the consistency and localized variation of k-mer-based genomic signatures across eukaryotic genomes.',art:'heatmap',links:[{label:'Journal',url:'https://doi.org/10.1038/s41598-026-40591-7'},{label:'Code',url:'https://github.com/Niousha12/Intragenomic_analysis'}],bibtex:'@article{genomicsignatures2026,\n  title={Genome-wide Pervasiveness and Localized Variation of k-mer-based Genomic Signatures in Eukaryotes},\n  year={2026},\n  note={Please verify author list and bibliographic details}\n}'},
    {id:'isoalign',year:2026,title:'IsoAlign: Isoform-Aware Cross-Modal Alignment via JEPA',authors:'Niousha Sadjadi and collaborators',venue:'ICLR 2027 submission · Under review',topics:['DNA–Protein','Multi-omics','Representation Learning','Foundation Models'],description:'Cross-modal representation learning to connect DNA sequences and protein isoforms.',art:'protein',links:[],bibtex:'@misc{isoalign2026,\n  title={IsoAlign: Isoform-Aware Cross-Modal Alignment via JEPA},\n  year={2026},\n  note={Under review; update citation before publishing}\n}'}
  ],
  awards: [
    {name:'David R. Cheriton Graduate Scholarship',organization:'University of Waterloo',date:''},
    {name:'Dr. Derick Wood Graduate Scholarship',organization:'University of Waterloo',date:''},
    {name:'Go-Bell Scholarship',organization:'University of Waterloo',date:''}
  ],
  // Replace preview with an image path and pdf with a real PDF path. Examples: assets/poster-barcodebert.jpg, posters/barcodebert.pdf
  posters: [
    {title:'BarcodeBERT',event:'NeurIPS 2023 SSL Workshop',preview:'',pdf:'',art:'dna'},
    {title:'Genomic Signatures',event:'ASHG 2026',preview:'',pdf:'',art:'heatmap'},
    {title:'KmeX',event:'EMGS 2026',preview:'',pdf:'',art:'network'}
  ],
  // OPTIONAL: Change or delete the entire Beyond Research section in index.html.
  beyondDescription:'A little space for the things that make life interesting beyond papers, experiments, and deadlines. Edit this to reflect your actual interests!',
  interests:[{icon:'✦',name:'Exploring',detail:'New places and ideas'},{icon:'◌',name:'Creating',detail:'Things outside research'},{icon:'☕',name:'Coffee breaks',detail:'A little time to recharge'}]
};
