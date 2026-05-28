import axios from "axios";

const state = {
  affiliateData: {
    affiliateName: "",
    affiliateAddress: "",
    firstName: "",
    lastName: "",
    phoneNumber: "",
    emailAddress: "",
    active: "",
    affiliateID: 0,
  },
};
const getters = {};
const actions = {
  getAffiliateList: () => {
    let token = localStorage.getItem("token");
    let config = {
      headers: { Authorization: `Bearer ${token}` },
    };

    return new Promise((resolve, reject) => {
      axios
        .get("/Admin/GetAllAffiliates", config)
        .then((res) => {
          if (res.status === 200) {
            resolve(res);
          }
        })
        .catch((err) => {
          reject(err);
        });
    });
  },
  clearStore:(vueContext)=>{
    vueContext.commit("mutateClearAffiliateData", null);
  },
  getAffiliate:(vueContext,payload)=>{
    let token = localStorage.getItem("token");
    actions.clearStore(vueContext);
    let config = {
        headers: { Authorization: `Bearer ${token}` },
        params: {
          AffiliateID: parseInt(payload),
        },
      };
      return new Promise((resolve, reject) => {
        axios
          .get("/Admin/GetAffiliate", config)
          .then((res) => {
            if (res.status === 200 && res.data.isSuccess==true) {
                vueContext.commit("mutateAffiliateData", res.data.data[0]);  
                state.affiliateData=res.data.data[0]  
              resolve(res.data.message);
            }
            else{
                reject(res.data.message);
            }
          })
          .catch((err) => {
            reject(err.data.message);
          });
      });
  },
  saveOrUpdateAffiliate:(vueContext, payload)=>{
    let token = localStorage.getItem("token");
    let config = {
      headers: { Authorization: `Bearer ${token}` },
    };
    if (payload) {
        return new Promise((resolve, reject) => {
          axios.post('/Admin/SaveOrUpdateAffiliate',payload, config)
            .then(res => {
              if (res.status === 200 && res.data.isSuccess==true) {
                vueContext.commit("mutateAffiliateData", res.data);
                resolve(res.data);
              }
              else{
                  reject(res.data)
              }
            })
            .catch((err) => {
              reject(err);
            });
        });
      }
  }
};
const mutations = {
    mutateClearAffiliateData:(state) => {
        state.affiliateData.affiliateAddress=""
        state.affiliateData.firstName=""
        state.affiliateData.lastName=""
        state.affiliateData.affiliateName=""
        state.affiliateData.phoneNumber=""
        state.affiliateData.emailAddress=""
       state.affiliateData.active=""
        state.affiliateData.affiliateID=0
    },
    mutateAffiliateData:(state, payload)=> {
    Object.assign(state.affiliateData, payload);

    },

};

export default {
  state,
  getters,
  actions,
  mutations,
};
